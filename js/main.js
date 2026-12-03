/* ============================================================
   SPIKEY V3 — Main JavaScript
   ============================================================ */

'use strict';

/* ---- Navigation: scroll sticky + burger menu ------------- */
(function initNav() {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
  }, { passive: true });

  // Burger toggle
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = burger.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));

      if (isOpen) {
        mobileMenu.classList.add('open');
        mobileMenu.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        // Trigger transition
        requestAnimationFrame(() => {
          mobileMenu.style.opacity = '1';
          mobileMenu.style.transform = 'translateY(0)';
        });
      } else {
        closeMobileMenu();
      }
    });

    // Close on mobile link click
    mobileMenu.querySelectorAll('.nav__mobile-link, .nav__mobile-cta').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  function closeMobileMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.style.opacity = '0';
    mobileMenu.style.transform = 'translateY(-20px)';
    document.body.style.overflow = '';
    setTimeout(() => {
      mobileMenu.classList.remove('open');
      mobileMenu.style.display = '';
    }, 400);
  }

  // Active nav link based on current page
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href && currentPath.endsWith(href.replace('../', '').replace('./', ''))) {
      link.classList.add('active');
    }
  });
})();


/* ---- Scroll reveal ---------------------------------------- */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
})();


/* ---- Counter animation ------------------------------------ */
(function initCounters() {
  const counters = [
    { el: document.getElementById('stat-projects'), target: 500, suffix: '' },
    { el: document.getElementById('stat-clients'), target: 200, suffix: '' },
    { el: document.getElementById('stat-years'), target: 3, suffix: '' },
    { el: document.getElementById('stat-rating'), target: 4.9, suffix: '', decimals: 1 },
  ];

  function animateCounter(el, target, duration = 1800, decimals = 0) {
    if (!el) return;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = target * ease;
      el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // Fire when stats bar enters viewport
  const statsBar = document.querySelector('.stats-bar');
  if (!statsBar) return;

  let animated = false;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      counters.forEach(c => animateCounter(c.el, c.target, 1800, c.decimals));
      observer.disconnect();
    }
  }, { threshold: 0.4 });

  observer.observe(statsBar);
})();


/* ---- Contact form ---------------------------------------- */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]')?.value.trim();
    const email = form.querySelector('[name="email"]')?.value.trim();
    const message = form.querySelector('[name="message"]')?.value.trim();

    if (!name || !email || !message) {
      showFormError('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormError('Please enter a valid email address.');
      return;
    }

    // Simulate submission
    const btn = form.querySelector('.form-submit');
    if (btn) {
      btn.textContent = 'Sending...';
      btn.disabled = true;
    }

    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    }, 1200);
  });

  function showFormError(msg) {
    let err = form.querySelector('.form-error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'form-error';
      err.style.cssText = 'color:var(--red);font-size:0.82rem;margin-bottom:12px;';
      form.prepend(err);
    }
    err.textContent = msg;
    setTimeout(() => err.remove(), 4000);
  }
})();


/* ---- Smooth scroll for anchor links ---------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* ---- Cursor sparkle effect (optional delight) ------------ */
(function initSparkle() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // Skip on touch devices

  let sparkleCount = 0;
  document.addEventListener('mousemove', (e) => {
    if (++sparkleCount % 6 !== 0) return; // Throttle

    const spark = document.createElement('div');
    spark.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--yellow);
      pointer-events: none;
      z-index: 99999;
      transform: translate(-50%, -50%) scale(1);
      opacity: 0.7;
      transition: transform 0.5s ease, opacity 0.5s ease;
    `;
    document.body.appendChild(spark);

    requestAnimationFrame(() => {
      spark.style.transform = `translate(-50%, -50%) scale(2.5) translateY(-${10 + Math.random() * 20}px)`;
      spark.style.opacity = '0';
    });

    setTimeout(() => spark.remove(), 600);
  });
})();


/* ---- Page load animation --------------------------------- */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
  // Fallback
  setTimeout(() => { document.body.style.opacity = '1'; }, 500);
})();
