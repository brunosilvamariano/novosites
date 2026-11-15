export function initializeNavigation(header) {
  const $ = window.jQuery;
  const compactNav = window.matchMedia('(width < 768px)');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;

  const trigger = header.querySelector('.menu-trigger');
  const nav = header.querySelector('#site-navigation');
  const panel = $(nav);
  const page = $('html, body');
  const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
  const scrollDuration = 500;
  let navigationFrame;
  let pendingLink;

  function setActiveLink(current) {
    sectionLinks.forEach((link) => {
      link.classList.toggle('active', link === current);
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateActiveLink() {
    if (navigationFrame) return;
    navigationFrame = requestAnimationFrame(() => {
      navigationFrame = null;
      if (pendingLink) return;
      const current = sectionLinks.findLast((link) => {
        const section = document.getElementById(link.hash.slice(1));
        if (!section) return false;
        const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        return section.getBoundingClientRect().top <= margin + 2;
      });

      setActiveLink(current);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true, signal });
  window.addEventListener('pageshow', updateActiveLink, { signal });
  updateActiveLink();

  function setMenu(open, animate = true) {
    trigger.classList.toggle('active', open);
    trigger.setAttribute('aria-expanded', String(open));
    nav.inert = compactNav.matches && !open;
    panel.stop(true, !animate);
    if (compactNav.matches) {
      panel[open ? 'slideDown' : 'slideUp'](animate && !motion.matches ? 200 : 0);
    } else {
      nav.style.removeProperty('display');
    }
  }

  setMenu(false, false);
  compactNav.addEventListener('change', () => setMenu(false, false), { signal });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && trigger.classList.contains('active')) {
      setMenu(false);
      trigger.focus();
    }
  }, { signal });

  function stopScroll() {
    page.stop(true, false);
    pendingLink = undefined;
    updateActiveLink();
  }

  window.addEventListener('wheel', stopScroll, { passive: true, signal });
  window.addEventListener('touchstart', stopScroll, { passive: true, signal });
  window.addEventListener('popstate', stopScroll, { signal });

  function handleClick(event) {
    if (event.target.closest('.menu-trigger')) {
      setMenu(!trigger.classList.contains('active'));
      return;
    }

    if (compactNav.matches && event.target.closest('a.nav-quote')) {
      trigger.focus({ preventScroll: true });
      setMenu(false);
      return;
    }

    const link = event.target.closest('.logo[href^="#"], #site-navigation a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    page.stop(true, false);
    const focusSection = compactNav.matches && nav.contains(link);
    if (focusSection) trigger.focus({ preventScroll: true });
    setMenu(false);
    setActiveLink(link);
    pendingLink = link;

    function destination() {
      if (link.hash === '#top') return 0;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      return window.scrollY + target.getBoundingClientRect().top - margin;
    }

    function finish() {
      if (pendingLink !== link) return;
      // Preserva o estado do Next e registra a âncora sem disparar outra rolagem.
      if (location.hash !== link.hash) history.pushState(history.state, '', link.hash);
      if (focusSection) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
      pendingLink = undefined;
    }

    const top = destination();
    if (motion.matches || Math.abs(top - window.scrollY) < 1) {
      window.scrollTo({ top, behavior: 'instant' });
      finish();
      return;
    }

    // O primeiro evento do Scholar inicia a rolagem e o segundo troca o destino
    // de 80 para 79 px, usando o swing do jQuery sobre a rolagem do navegador.
    if (nav.contains(link)) {
      page.animate({ scrollTop: top - 1 }, 700);
      page.stop();
    }
    page.animate({ scrollTop: top }, scrollDuration, 'swing', finish);
  }

  return {
    handleClick,
    dispose() {
      listeners.abort();
      page.stop(true, false);
      panel.stop(true, true);
      cancelAnimationFrame(navigationFrame);
    },
  };
}
