(() => {
  'use strict';

  // A troca de orientação ou largura preserva o estado da página.
  const compactNav = window.matchMedia('(max-width: 991.98px)');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const trigger = document.querySelector('.menu-trigger');
  const nav = document.querySelector('#site-navigation');
  const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
  let scrollFrame;
  let navigationFrame;
  let pendingLink;

  function setActiveLink(current) {
    sectionLinks.forEach((link) => {
      link.classList.toggle('active', link === current);
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', () => {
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
  }, { passive: true });

  function setMenu(open) {
    if (open) nav.style.setProperty('--nav-open-height', nav.scrollHeight + 'px');
    trigger.classList.toggle('active', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  trigger.addEventListener('click', () => setMenu(!trigger.classList.contains('active')));
  compactNav.addEventListener('change', () => setMenu(false));
  document.querySelector('.main-nav .logo').addEventListener('click', () => setMenu(false));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && trigger.classList.contains('active')) {
      setMenu(false);
      trigger.focus();
    }
  });

  nav.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    setActiveLink(link);
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    cancelAnimationFrame(scrollFrame);
    if (motion.matches) {
      pendingLink = undefined;
      target.scrollIntoView({ behavior: 'instant' });
      return;
    }

    pendingLink = link;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const from = window.scrollY;
    const distance = target.getBoundingClientRect().top - margin;
    const start = performance.now();

    function animate(now) {
      const progress = Math.max(0, Math.min((now - start) / 500, 1));
      const eased = (1 - Math.cos(Math.PI * progress)) / 2;
      window.scrollTo({ top: from + distance * eased, behavior: 'instant' });
      if (progress < 1) scrollFrame = requestAnimationFrame(animate);
      else pendingLink = undefined;
    }

    scrollFrame = requestAnimationFrame(animate);
  });
})();
