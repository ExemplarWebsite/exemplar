/* Exemplar Financial Services — site script */
(function () {
  // ---------- Icon sprite ----------
  const s = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  const icons = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/><path d="M3.5 12h4l2-3 3 6 2-3h6"/>',
    scroll: '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/><path d="M10 8h6M10 12h6"/>',
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/><path d="M22 10v6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    tree: '<path d="M12 22v-7"/><path d="M12 15a5 5 0 0 0 5-5 5 5 0 0 0-1.5-3.6A4 4 0 0 0 12 2a4 4 0 0 0-3.5 4.4A5 5 0 0 0 7 10a5 5 0 0 0 5 5z"/><path d="M8 22h8"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18"/><path d="M7 6h1v4M16.7 13.9l.7.7-2.8 2.8"/>',
    brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    video: '<path d="m23 7-7 5 7 5z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'
  };
  const sprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sprite.setAttribute('style', 'display:none');
  sprite.setAttribute('aria-hidden', 'true');
  sprite.innerHTML = Object.entries(icons)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" ${s}>${v}</symbol>`).join('');
  document.body.prepend(sprite);

  // ---------- Header on scroll + floating CTA ----------
  const header = document.querySelector('.site-header');
  const floatCta = document.querySelector('.float-cta');
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle('scrolled', y > 20);
    floatCta && floatCta.classList.toggle('show', y > 600);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- Mobile menu ----------
  const menu = document.querySelector('.mobile-menu');
  document.querySelectorAll('[data-menu-open]').forEach(b => b.addEventListener('click', () => {
    menu.classList.add('open'); document.body.style.overflow = 'hidden';
  }));
  document.querySelectorAll('[data-menu-close], .mobile-menu a').forEach(b => b.addEventListener('click', () => {
    menu.classList.remove('open'); document.body.style.overflow = '';
  }));

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  // A fast scroll or an anchor jump can carry an element past the viewport
  // without it ever "intersecting", so also show anything that is already
  // above the bottom of the screen.
  const catchUp = () => {
    document.querySelectorAll('.reveal:not(.in)').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('in'); io.unobserve(el); }
    });
  };
  window.addEventListener('scroll', catchUp, { passive: true });
  window.addEventListener('load', catchUp);
  window.addEventListener('hashchange', catchUp);
  catchUp();

  // ---------- Opening animation: on small screens the sun and skyline sit
  // below the fold, so hold them until they are scrolled into view ----------
  const sun = document.querySelector('.sunrise');
  const city = document.querySelector('.hero .skyline');
  if (sun && city && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const hold = (el, share, play) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.75) return;
      el.classList.add('hold');
      const seen = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        seen.disconnect();
        play(el);
      }, { threshold: share });
      seen.observe(el);
    };
    hold(sun, 0.3, el => el.classList.remove('hold'));
    hold(city, 0.3, el => {
      el.onload = () => el.classList.remove('hold');
      el.src = 'assets/img/skyline-live.svg?play'; // fresh load restarts it
    });
  }

  // ---------- Life stage tabs (all panels show if scripts are off) ----------
  const tabs = [...document.querySelectorAll('.stage-tab')];
  const pick = tab => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      pick(next); next.focus();
    });
  });
  if (tabs.length) pick(tabs[0]);

  // ---------- Marquee: duplicate track for a seamless loop ----------
  document.querySelectorAll('.marquee-track').forEach(t => { t.innerHTML += t.innerHTML; });

  // ---------- Year ----------
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  // ---------- Contact form ----------
  // No backend yet: the form opens the visitor's email app with the message filled in.
  // To collect submissions directly, point the form's action at a form service (e.g. Formspree)
  // and remove the handler below.
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      const interests = d.getAll('interest').join(', ') || 'Not specified';
      const body = [
        `Name: ${d.get('first')} ${d.get('last')}`,
        `Email: ${d.get('email')}`,
        `Phone: ${d.get('phone') || '-'}`,
        `Preferred contact: ${d.get('method')}`,
        `Interested in: ${interests}`,
        '',
        d.get('message') || ''
      ].join('\n');
      const subject = `Consultation request from ${d.get('first')} ${d.get('last')}`;
      window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      form.querySelector('.form-success').classList.add('show');
    });
  }
})();
