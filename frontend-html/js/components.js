/* ============================================================
   YEN Golf — Shared Components (Navbar + Footer)
   Injected into every page so markup stays DRY.
   ============================================================ */

/* ---- Resolve relative root path ---- */
function rootPath() {
  const depth = (window.location.pathname.match(/\//g) || []).length;
  if (depth <= 1) return './';                  // e.g. /index.html
  const extra = depth - 1;
  return '../'.repeat(extra);                   // e.g. ../../
}

document.addEventListener('DOMContentLoaded', function () {
  const R = rootPath();

  /* ============================================================
     NAVBAR
     ============================================================ */
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="navbar-inner container">
      <!-- Logo -->
      <a href="${R}index.html" class="navbar-logo">
        <div class="logo-circle">YEN</div>
        <span class="logo-text">Golf</span>
      </a>

      <!-- Desktop Links -->
      <div class="nav-links">
        <a href="${R}index.html"              class="nav-link">Home</a>

        <div class="nav-dropdown">
          <button class="nav-dropdown-btn">
            Packages
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          <div class="nav-dropdown-menu">
            <a href="${R}cohort-signup.html"          class="nav-dropdown-item">Windsor Golf Hotel</a>
            <a href="${R}packages/golf-park.html"     class="nav-dropdown-item">Golf Park Kenya</a>
            <a href="${R}packages/handicap.html"      class="nav-dropdown-item">Get Your Handicap</a>
            <a href="${R}packages/corporate.html"     class="nav-dropdown-item">Corporate Package</a>
            <a href="${R}packages/partner-promo.html" class="nav-dropdown-item">Partner Promo</a>
          </div>
        </div>

        <a href="${R}cohorts.html"      class="nav-link">Cohorts</a>
        <a href="${R}events.html"       class="nav-link">Events</a>
        <a href="${R}tours.html"        class="nav-link">Tours</a>
        <a href="${R}about.html"        class="nav-link">About</a>
        <a href="${R}contact.html"      class="nav-link">Contact</a>
      </div>

      <!-- Desktop CTA -->
      <div class="navbar-cta">
        <a href="tel:+254722123456" class="navbar-phone">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          +254 722 123 456
        </a>
        <a href="${R}cohort-signup.html" class="btn btn-gold">Cohort Sign Up</a>
      </div>

      <!-- Mobile Toggle -->
      <button class="mobile-menu-btn" aria-label="Open menu">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
             fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="6"  x2="21" y2="6"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- Mobile Menu Overlay -->
    <div class="mobile-overlay">
      <div class="mobile-overlay-bg"></div>
      <div class="mobile-menu-panel">
        <div class="mobile-menu-inner">
          <div class="mobile-menu-header">
            <a href="${R}index.html" class="navbar-logo">
              <div class="logo-circle">YEN</div>
              <span class="logo-text">Golf</span>
            </a>
            <button class="mobile-close-btn" aria-label="Close menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <nav>
            <a href="${R}index.html"    class="mobile-nav-link">Home</a>
            <div class="mobile-nav-link mobile-nav-category">Packages</div>
            <div class="mobile-nav-sub">
              <a href="${R}cohort-signup.html"          class="mobile-nav-sub-link">Windsor Golf Hotel</a>
              <a href="${R}packages/golf-park.html"     class="mobile-nav-sub-link">Golf Park Kenya</a>
              <a href="${R}packages/handicap.html"      class="mobile-nav-sub-link">Get Your Handicap</a>
              <a href="${R}packages/corporate.html"     class="mobile-nav-sub-link">Corporate Package</a>
              <a href="${R}packages/partner-promo.html" class="mobile-nav-sub-link">Partner Promo</a>
            </div>
            <a href="${R}cohorts.html"    class="mobile-nav-link">Cohorts</a>
            <a href="${R}events.html"     class="mobile-nav-link">Events</a>
            <a href="${R}tours.html"      class="mobile-nav-link">Tours</a>
            <a href="${R}about.html"      class="mobile-nav-link">About</a>
            <a href="${R}contact.html"    class="mobile-nav-link">Contact</a>
          </nav>
          <div class="mobile-menu-footer">
            <a href="tel:+254722123456" class="navbar-phone">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              +254 722 123 456
            </a>
            <a href="${R}cohort-signup.html" class="btn btn-gold btn-full" style="justify-content:center;">Cohort Sign Up</a>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.prepend(nav);

  /* ============================================================
     FOOTER
     ============================================================ */
  const footer = document.createElement('footer');
  const year = new Date().getFullYear();
  footer.innerHTML = `
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand -->
          <div class="footer-brand">
            <div class="navbar-logo" style="margin-bottom:1rem;">
              <div class="footer-logo-circle">YEN</div>
              <span class="footer-logo-text">Golf</span>
            </div>
            <p>Professional golf training and tournaments in Kenya.
               Transform your game with our expert instructors and world-class facilities.</p>
            <div class="footer-contact">
              <a href="mailto:golf@yenafrica.net">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                golf@yenafrica.net
              </a>
              <a href="tel:+254722123456">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                +254 722 123 456
              </a>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Runda Mall, Kiambu Road, Nairobi
              </span>
            </div>
          </div>

          <!-- About -->
          <div class="footer-section">
            <h3>About YEN Golf</h3>
            <ul>
              <li><a href="${R}about.html">Our Story</a></li>
              <li><a href="${R}about.html">Mission &amp; Vision</a></li>
              <li><a href="${R}about.html">Our Team</a></li>
              <li><a href="${R}partnerships.html">Partners</a></li>
            </ul>
          </div>

          <!-- Packages -->
          <div class="footer-section">
            <h3>Training Packages</h3>
            <ul>
              <li><a href="${R}cohort-signup.html">Windsor Golf Hotel</a></li>
              <li><a href="${R}packages/golf-park.html">Golf Park Kenya</a></li>
              <li><a href="${R}packages/handicap.html">Get Your Handicap</a></li>
              <li><a href="${R}packages/corporate.html">Corporate Package</a></li>
            </ul>
          </div>

          <!-- Resources + Legal -->
          <div class="footer-section">
            <h3>Resources</h3>
            <ul>
              <li><a href="${R}cohorts.html">Past Cohorts</a></li>
              <li><a href="${R}testimonials.html">Testimonials</a></li>
              <li><a href="${R}newsletters.html">Newsletters</a></li>
              <li><a href="${R}faq.html">FAQs</a></li>
            </ul>
            <h3 style="margin-top:1.5rem;">Legal</h3>
            <ul>
              <li><a href="${R}legal/terms.html">Terms of Service</a></li>
              <li><a href="${R}legal/privacy.html">Privacy Policy</a></li>
              <li><a href="${R}legal/disclaimer.html">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        <!-- Social + bottom bar -->
        <div class="footer-bottom-bar">
          <p>Follow us on social media for updates and golf tips</p>
          <div class="social-links">
            <a href="https://facebook.com/yengolf"        target="_blank" rel="noopener" class="social-link" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://twitter.com/yengolf"         target="_blank" rel="noopener" class="social-link" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
              </svg>
            </a>
            <a href="https://instagram.com/yengolf"       target="_blank" rel="noopener" class="social-link" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://linkedin.com/company/yengolf" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                   fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-copyright">
      <div class="container">
        <p>&copy; ${year} YEN Golf. All rights reserved.</p>
        <p>Designed with &hearts; for golf enthusiasts in Kenya</p>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
});
