/* ============================================================
   YEN Golf — Main JavaScript
   Handles: navbar, hero slider, stats counter, testimonials,
            FAQ accordion, contact form, cohort signup steps,
            scroll animations, toast notifications
   ============================================================ */

/* ---- Navbar ---- */
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Glassmorphic on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile menu
  const mobileBtn   = document.querySelector('.mobile-menu-btn');
  const overlay     = document.querySelector('.mobile-overlay');
  const overlayBg   = document.querySelector('.mobile-overlay-bg');
  const closeBtn    = document.querySelector('.mobile-close-btn');

  function openMenu() { overlay && overlay.classList.add('open'); }
  function closeMenu() { overlay && overlay.classList.remove('open'); }

  mobileBtn   && mobileBtn.addEventListener('click', openMenu);
  overlayBg   && overlayBg.addEventListener('click', closeMenu);
  closeBtn    && closeBtn.addEventListener('click', closeMenu);

  // Dropdown (desktop) — toggle on click as well as CSS hover
  const dropdownBtn = document.querySelector('.nav-dropdown-btn');
  const dropdown    = document.querySelector('.nav-dropdown');
  if (dropdownBtn && dropdown) {
    dropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  }

  // Highlight active link
  const path = window.location.pathname.replace(/\/$/, '');
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').replace(/\/$/, '');
    if (href && href === path) link.classList.add('active');
  });
})();


/* ---- Hero Slider ---- */
(function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current] && dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current] && dots[current].classList.add('active');
  }

  function startAutoPlay() {
    timer = setInterval(() => goTo(current + 1), 6000);
  }

  function resetAutoPlay() {
    clearInterval(timer);
    startAutoPlay();
  }

  const prevBtn = document.querySelector('.hero-prev');
  const nextBtn = document.querySelector('.hero-next');
  prevBtn && prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoPlay(); });
  nextBtn && nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoPlay(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { goTo(i); resetAutoPlay(); });
  });

  goTo(0);
  startAutoPlay();
})();


/* ---- Stats Counter ---- */
(function initStatsCounter() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const duration = parseInt(el.dataset.duration || '2000', 10);
    const suffix   = el.dataset.suffix || '';
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();


/* ---- Testimonials Carousel ---- */
(function initTestimonialsCarousel() {
  const items = document.querySelectorAll('.testimonial-item');
  const dots  = document.querySelectorAll('.testimonial-dot');
  if (!items.length) return;

  let current = 0;

  function goTo(index) {
    items[current].style.display = 'none';
    dots[current] && dots[current].classList.remove('active');
    current = (index + items.length) % items.length;
    items[current].style.display = 'block';
    dots[current] && dots[current].classList.add('active');
  }

  document.querySelector('.testimonial-prev') &&
    document.querySelector('.testimonial-prev').addEventListener('click', () => goTo(current - 1));
  document.querySelector('.testimonial-next') &&
    document.querySelector('.testimonial-next').addEventListener('click', () => goTo(current + 1));

  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  // Init
  items.forEach((item, i) => { item.style.display = i === 0 ? 'block' : 'none'; });
  dots[0] && dots[0].classList.add('active');

  // Auto-advance every 5s
  setInterval(() => goTo(current + 1), 5000);
})();


/* ---- FAQ Accordion ---- */
(function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));

      if (!isOpen) item.classList.add('open');
    });
  });
})();


/* ---- Contact Form ---- */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');

    const data = Object.fromEntries(new FormData(form));
    let valid = true;

    // Basic validation
    if (!data.name || data.name.trim().length < 2) {
      showFieldError('name', 'Name must be at least 2 characters');
      valid = false;
    }
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      showFieldError('email', 'Please enter a valid email address');
      valid = false;
    }
    if (!data.phone || data.phone.trim().length < 10) {
      showFieldError('phone', 'Phone number must be at least 10 characters');
      valid = false;
    }
    if (!data.subject || data.subject.trim().length < 5) {
      showFieldError('subject', 'Subject must be at least 5 characters');
      valid = false;
    }
    if (!data.message || data.message.trim().length < 10) {
      showFieldError('message', 'Message must be at least 10 characters');
      valid = false;
    }

    if (!valid) return;

    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    try {
      /* API call — un-comment to enable
      await fetch('http://localhost:8000/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      */
      await new Promise(r => setTimeout(r, 1000)); // simulate
      showToast('Message sent! We\'ll get back to you soon.', 'success');
      form.reset();
    } catch {
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = 'Send Message <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
    }
  });

  function showFieldError(field, msg) {
    const el = document.getElementById(`error-${field}`);
    if (el) el.textContent = msg;
  }
})();


/* ---- Cohort Signup — Multi-step ---- */
(function initCohortSignup() {
  const form = document.getElementById('cohort-signup');
  if (!form) return;

  let currentStep = 1;
  let selectedPackage = null;

  function goToStep(step) {
    document.querySelectorAll('.step-panel').forEach((p, i) => {
      p.classList.toggle('active', i + 1 === step);
    });
    document.querySelectorAll('.step-circle').forEach((c, i) => {
      c.classList.toggle('active', i + 1 === step);
      c.classList.toggle('done', i + 1 < step);
      if (i + 1 < step) c.innerHTML = '&#10003;';
      else c.textContent = i + 1;
    });
    document.querySelectorAll('.step-line').forEach((l, i) => {
      l.classList.toggle('done', i + 1 < step);
    });
    currentStep = step;
  }

  // Package selection
  document.querySelectorAll('.package-select-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedPackage = {
        id: btn.dataset.pkgId,
        name: btn.dataset.pkgName,
        price: btn.dataset.pkgPrice,
        days: btn.dataset.pkgDays,
      };

      // Highlight selected
      document.querySelectorAll('.package-card').forEach(c => c.classList.remove('selected'));
      btn.closest('.package-card').classList.add('selected');

      // Populate preferred day options
      const daySelect = document.getElementById('preferredDay');
      if (daySelect && selectedPackage.days) {
        daySelect.innerHTML = '<option value="">Select a day</option>';
        selectedPackage.days.split(',').forEach(day => {
          const opt = document.createElement('option');
          opt.value = day.trim();
          opt.textContent = day.trim();
          daySelect.appendChild(opt);
        });
      }

      goToStep(2);
    });
  });

  // Step 2 → step 3
  const step2Form = document.getElementById('step2-form');
  step2Form && step2Form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedPackage) return;

    // Populate payment summary
    const summaryName  = document.getElementById('summary-name');
    const summaryEmail = document.getElementById('summary-email');
    const summaryPhone = document.getElementById('summary-phone');
    const summaryDay   = document.getElementById('summary-day');
    const summaryPkg   = document.getElementById('summary-package');
    const summaryPrice = document.getElementById('summary-price');
    const fd = new FormData(step2Form);

    if (summaryName)  summaryName.textContent  = fd.get('fullName') || '';
    if (summaryEmail) summaryEmail.textContent  = fd.get('email') || '';
    if (summaryPhone) summaryPhone.textContent  = fd.get('phoneNumber') || '';
    if (summaryDay)   summaryDay.textContent    = fd.get('preferredDay') || '';
    if (summaryPkg)   summaryPkg.textContent    = selectedPackage.name;
    if (summaryPrice) summaryPrice.textContent  = 'KES ' + parseInt(selectedPackage.price).toLocaleString();

    goToStep(3);
  });

  // Back buttons
  document.getElementById('back-to-1') &&
    document.getElementById('back-to-1').addEventListener('click', () => goToStep(1));
  document.getElementById('back-to-2') &&
    document.getElementById('back-to-2').addEventListener('click', () => goToStep(2));

  // M-Pesa button
  document.getElementById('mpesa-btn') &&
    document.getElementById('mpesa-btn').addEventListener('click', () => {
      /* API call — un-comment to enable
      fetch('http://localhost:8000/api/registrations/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, package_id: selectedPackage.id }),
      });
      */
      showToast('M-Pesa payment initiated! Check your phone for the STK push.', 'success');
    });

  goToStep(1);
})();


/* ---- Tournament Registration Modal ---- */
(function initTournamentModal() {
  const modal = document.getElementById('registration-modal');
  if (!modal) return;

  document.querySelectorAll('.register-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const details = JSON.parse(btn.dataset.tournament || '{}');
      document.getElementById('modal-tournament-name') &&
        (document.getElementById('modal-tournament-name').textContent = details.name || '');
      document.getElementById('modal-tournament-date') &&
        (document.getElementById('modal-tournament-date').textContent = details.date || '');
      document.getElementById('modal-tournament-fee') &&
        (document.getElementById('modal-tournament-fee').textContent = 'KES ' + (parseInt(details.fee || 0)).toLocaleString());
      modal.classList.add('open');
    });
  });

  document.querySelectorAll('.modal-close, .modal-backdrop').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) modal.classList.remove('open');
    });
  });
})();


/* ---- Scroll-triggered fade-up animations ---- */
(function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => obs.observe(el));
})();


/* ---- Toast notification helper ---- */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✓' : '✕'}</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
