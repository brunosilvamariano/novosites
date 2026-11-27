/* Progressive enhancement only: language navigation works without JavaScript. */
;(() => {
  'use strict'
  const source = document.getElementById('site-messages')
  if (!source) return
  const messages = JSON.parse(source.textContent)
  const carousels = document.querySelectorAll('.owl-carousel')
  function updateCarousel(carousel) {
    carousel.querySelectorAll('.owl-item').forEach(item => {
      const hidden = !item.classList.contains('active')
      item.setAttribute('aria-hidden', String(hidden))
      item.querySelectorAll('a, button').forEach(control => {
        if (hidden) control.setAttribute('tabindex', '-1')
        else control.removeAttribute('tabindex')
      })
    })
    carousel.querySelectorAll('.owl-prev,.owl-next').forEach(button => {
      button.type = 'button'
      button.setAttribute('aria-label',button.classList.contains('owl-prev') ? messages.previousSlide : messages.nextSlide)
    })
  }
  carousels.forEach(carousel => {
    updateCarousel(carousel)
    if (window.jQuery) {
      window.jQuery(carousel).on('changed.owl.carousel translated.owl.carousel', () => updateCarousel(carousel))
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) window.jQuery(carousel).trigger('stop.owl.autoplay')
    }
    carousel.addEventListener('focusin', () => window.jQuery?.(carousel).trigger('stop.owl.autoplay'))
  })
  // Desktop menus open on hover and keyboard focus; a click must not leave them in a stuck "open" state.
  const desktop = window.matchMedia('(min-width: 992px)')
  document.addEventListener('click', event => {
    const toggle = event.target.closest('.navbar .dropdown-toggle')
    if (!toggle || !desktop.matches) return
    event.preventDefault()
    event.stopPropagation()
  }, true)
  // Hero arrows: on stacked layouts keep them at the vertical centre of the active slide's photo.
  const hero = document.querySelector('.header-carousel')
  function placeHeroArrows() {
    if (!hero) return
    const photo = hero.querySelector('.owl-item.active .carousel-img')
    if (!photo) return
    const box = hero.getBoundingClientRect(), image = photo.getBoundingClientRect()
    hero.style.setProperty('--hero-arrow-top', `${Math.round(image.top - box.top + image.height / 2)}px`)
  }
  if (hero) {
    window.addEventListener('load', placeHeroArrows)
    window.addEventListener('resize', placeHeroArrows)
    if (window.jQuery) window.jQuery(hero).on('initialized.owl.carousel changed.owl.carousel translated.owl.carousel refreshed.owl.carousel', () => requestAnimationFrame(placeHeroArrows))
    placeHeroArrows()
  }
  const form = document.getElementById('contactForm')
  if (!form) return
  const fields = Array.from(form.querySelectorAll('input:not([type="checkbox"]), textarea'))
  const consent = form.querySelector('#consent')
  function validate(field) {
    let error = ''
    if (field.required && !field.value.trim()) error = messages.required
    else if (field.type === 'email' && field.validity.typeMismatch) error = messages.invalidEmail
    else if (field.type === 'tel' && field.value.trim() && !/^[+\d][\d\s().-]{5,24}$/.test(field.value.trim())) error = messages.invalidPhone
    const target = document.getElementById(field.id + '-error')
    if (target) target.textContent = error
    field.setAttribute('aria-invalid', String(Boolean(error)))
    return !error
  }
  fields.forEach(field => field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validate(field)
    document.getElementById('request-result').hidden = true
    document.getElementById('request-status').textContent = ''
  }))
  consent.addEventListener('change', () => {
    document.getElementById('consent-error').textContent = ''
    consent.removeAttribute('aria-invalid')
    document.getElementById('request-result').hidden = true
  })
  form.addEventListener('submit', event => {
    event.preventDefault()
    const invalid = fields.filter(field => !validate(field))
    if (!consent.checked) {
      document.getElementById('consent-error').textContent = messages.missingConsent
      consent.setAttribute('aria-invalid','true')
      invalid.push(consent)
    }
    if (invalid.length) { invalid[0].focus(); return }
    const summary = [messages.request, '', ...fields.filter(field => field.value.trim()).map(field => `${form.querySelector(`label[for="${field.id}"]`).textContent.replace('*','').trim()}: ${field.value.trim()}`)].join('\n')
    form.querySelector('.request-summary').textContent = summary
    document.getElementById('request-status').textContent = messages.prepared
    document.getElementById('request-result').hidden = false
  })
  form.querySelector('.copy-request').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(form.querySelector('.request-summary').textContent)
      document.getElementById('request-status').textContent = messages.copied
    } catch {
      document.getElementById('request-status').textContent = messages.copyError
      form.querySelector('.request-summary').focus()
    }
  })
})()



// Mobile panel behavior; keep Bootstrap 5.0 as the single collapse controller.
;(() => {
  const nav = document.querySelector('body > header .navbar');
  const panel = nav?.querySelector('#navbarCollapse');
  const toggle = nav?.querySelector('.navbar-toggler');
  if (!panel || !toggle || !window.bootstrap?.Collapse) return;
  const media = matchMedia('(max-width:991.98px)');
  const controller = bootstrap.Collapse.getInstance(panel) || new bootstrap.Collapse(panel,{toggle:false});
  const backdrop = document.createElement('div');
  backdrop.className = 'carol-menu-backdrop';
  backdrop.setAttribute('aria-hidden','true');
  document.body.append(backdrop);
  let queuedClose = false, anchor = null;
  const close = () => {
    if (panel.classList.contains('collapsing')) queuedClose = true;
    else controller.hide();
  };
  const measure = () => panel.style.setProperty('--menu-available', Math.max(160, innerHeight - nav.getBoundingClientRect().bottom - 14) + 'px');
  toggle.setAttribute('aria-label','Abrir menu');
  panel.addEventListener('show.bs.collapse', () => { measure(); document.body.classList.add('carol-menu-open'); toggle.setAttribute('aria-label','Fechar menu'); });
  panel.addEventListener('shown.bs.collapse', () => { if (queuedClose) { queuedClose = false; controller.hide(); } });
  panel.addEventListener('hide.bs.collapse', () => document.body.classList.remove('carol-menu-open'));
  panel.addEventListener('hidden.bs.collapse', () => {
    toggle.setAttribute('aria-label','Abrir menu');
    panel.querySelectorAll('.dropdown-menu.show').forEach(menu => (bootstrap.Dropdown.getInstance(menu.previousElementSibling) || new bootstrap.Dropdown(menu.previousElementSibling)).hide());
    if (anchor) { document.getElementById(anchor)?.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'}); anchor = null; }
  });
  document.addEventListener('click', event => {
    if (!media.matches) return;
    if (!nav.contains(event.target)) { close(); return; }
    const link = event.target.closest('a:not(.dropdown-toggle)');
    if (link) { const href = link.getAttribute('href'); anchor = href?.startsWith('#') ? href.slice(1) : null; close(); }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && media.matches && (panel.classList.contains('show') || panel.classList.contains('collapsing'))) { close(); toggle.focus(); }
  },true);
  addEventListener('resize', measure);
  addEventListener('scroll', () => { if (document.body.classList.contains('carol-menu-open')) measure(); }, {passive:true});
  media.addEventListener('change', () => { if (!media.matches) { close(); document.body.classList.remove('carol-menu-open'); } });
})();
