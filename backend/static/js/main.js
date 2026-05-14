/* YEN Golf — main.js */

document.addEventListener('DOMContentLoaded', function () {

  // ── Navbar scroll state + offset ─────────────────────────────
  const navbar = document.getElementById('navbar');
  const spacer = document.getElementById('nav-spacer');
  function applyNavOffset() {
    if (navbar && spacer) {
      spacer.style.height = navbar.offsetHeight + 'px';
    }
  }
  if (navbar) {
    const updateNav = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
    applyNavOffset();
    window.addEventListener('resize', applyNavOffset);
  }

  // ── Mobile menu ──────────────────────────────────────────────
  const overlay   = document.getElementById('mobile-overlay');
  const openBtn   = document.getElementById('mobile-menu-btn');
  const closeBtn  = document.getElementById('mobile-close-btn');
  const overlayBg = document.getElementById('mobile-overlay-bg');

  function openMenu()  { if (overlay) overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeMenu() { if (overlay) overlay.classList.remove('open'); document.body.style.overflow = ''; }

  if (openBtn)   openBtn.addEventListener('click', openMenu);
  if (closeBtn)  closeBtn.addEventListener('click', closeMenu);
  if (overlayBg) overlayBg.addEventListener('click', closeMenu);

  // ── Hero Slider ──────────────────────────────────────────────
  const heroSlider = document.querySelector('.hero-slider');
  if (heroSlider) {
    const slides   = heroSlider.querySelectorAll('.hero-slide');
    const dotsEl   = document.getElementById('hero-dots');
    const prevBtn  = heroSlider.querySelector('.hero-prev');
    const nextBtn  = heroSlider.querySelector('.hero-next');
    let current    = 0;
    let autoTimer  = null;

    // Build dots
    if (dotsEl) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        dot.addEventListener('click', () => goTo(i));
        dotsEl.appendChild(dot);
      });
    }

    function goTo(n) {
      slides[current].classList.remove('active');
      if (dotsEl) dotsEl.children[current]?.classList.remove('active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (dotsEl) dotsEl.children[current]?.classList.add('active');
    }

    function startAuto() { autoTimer = setInterval(() => goTo(current + 1), 5000); }
    function resetAuto() { clearInterval(autoTimer); startAuto(); }

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

    if (slides.length > 1) startAuto();
  }

  // ── Stats Counter ────────────────────────────────────────────
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  if (statNumbers.length) {
    const animateCount = (el) => {
      const target   = parseInt(el.getAttribute('data-count'));
      const suffix   = el.getAttribute('data-suffix') || '';
      const duration = parseInt(el.getAttribute('data-duration')) || 2000;
      const start    = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(ease * target).toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); observer.unobserve(e.target); } });
    }, { threshold: 0.3 });

    statNumbers.forEach(el => observer.observe(el));
  }

  // ── Testimonials Carousel ─────────────────────────────────────
  const track   = document.getElementById('testimonials-track');
  const tDots   = document.getElementById('testimonial-dots');
  const tPrev   = document.getElementById('testimonial-prev');
  const tNext   = document.getElementById('testimonial-next');

  if (track) {
    const items   = track.querySelectorAll('.testimonial-item');
    let tCurrent  = 0;

    function visibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768)  return 2;
      return 1;
    }

    function maxIndex() { return Math.max(0, items.length - visibleCount()); }

    // Build dots
    if (tDots) {
      for (let i = 0; i <= maxIndex(); i++) {
        const dot = document.createElement('button');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => tGoTo(i));
        tDots.appendChild(dot);
      }
    }

    function tGoTo(n) {
      tCurrent = Math.max(0, Math.min(n, maxIndex()));
      const itemW = items[0].offsetWidth + 24; // gap
      track.style.transform = `translateX(-${tCurrent * itemW}px)`;
      track.style.transition = 'transform 0.4s ease';
      if (tDots) {
        tDots.querySelectorAll('.testimonial-dot').forEach((d, i) => d.classList.toggle('active', i === tCurrent));
      }
    }

    if (tPrev) tPrev.addEventListener('click', () => tGoTo(tCurrent - 1));
    if (tNext) tNext.addEventListener('click', () => tGoTo(tCurrent + 1));

    window.addEventListener('resize', () => tGoTo(tCurrent));
  }

  // ── FAQ Accordion ─────────────────────────────────────────────
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Fade-up Animations ────────────────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length && 'IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach((e, idx) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), idx * 80);
          fadeObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => fadeObserver.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('visible'));
  }

});
