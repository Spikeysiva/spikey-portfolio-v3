/* ============================================================
   SPIKEY V3 — Main JavaScript
   ============================================================ */

'use strict';

/* ---- Navigation: scroll sticky + accessible mobile menu ----- */
(function initNav() {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!nav || !burger || !mobileMenu) return;

  let closeTimer = null;
  let previousFocus = null;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  function getMenuItems() {
    return Array.from(mobileMenu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(item => item.getClientRects().length > 0);
  }

  function openMobileMenu() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    previousFocus = document.activeElement;
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenu.classList.add('open');
    mobileMenu.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      const firstItem = getMenuItems()[0];
      if (firstItem) firstItem.focus();
    });
  }

  function closeMobileMenu(restoreFocus = true) {
    if (!burger.classList.contains('open')) return;
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';

    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      mobileMenu.style.display = '';
      closeTimer = null;
    }, 480);

    if (restoreFocus && previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
  }

  burger.addEventListener('click', () => {
    burger.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
  });

  mobileMenu.querySelectorAll('.nav__mobile-link, .nav__mobile-cta').forEach(link => {
    link.addEventListener('click', () => closeMobileMenu(false));
  });

  document.addEventListener('keydown', event => {
    if (!burger.classList.contains('open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeMobileMenu();
      return;
    }

    if (event.key === 'Tab') {
      const items = getMenuItems();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // If the viewport returns to desktop width, do not leave the page locked.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && burger.classList.contains('open')) {
      closeMobileMenu(false);
    }
  }, { passive: true });

  // Active nav link based on current page.
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const normalizedHref = href.replace(/^\.\.\//, '').replace(/^\.\//, '');
    if (normalizedHref && currentPath.endsWith(normalizedHref)) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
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


/* ---- Counter animation (runs only if stat spans are present) ---- */
(function initCounters() {
  // These IDs are only present if the owner opts back in with verified numbers.
  // The default stats bar no longer uses animated counters.
  var counters = [
    { id: 'stat-projects', target: 500, decimals: 0 },
    { id: 'stat-clients',  target: 200, decimals: 0 },
    { id: 'stat-years',    target: 3,   decimals: 0 },
    { id: 'stat-rating',   target: 4.9, decimals: 1 },
  ].filter(function(c) { return !!document.getElementById(c.id); });

  if (!counters.length) return;

  function animateCounter(el, target, duration, decimals) {
    var start = performance.now();
    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = decimals > 0 ? (target * ease).toFixed(decimals) : Math.round(target * ease);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  var statsBar = document.querySelector('.stats-bar');
  if (!statsBar) return;
  var animated = false;
  var observer = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      counters.forEach(function(c) {
        animateCounter(document.getElementById(c.id), c.target, 1800, c.decimals);
      });
      observer.disconnect();
    }
  }, { threshold: 0.4 });
  observer.observe(statsBar);
})();


/* ---- Contact form ---------------------------------------- */
(function initContactForm() {
  document.querySelectorAll('[data-contact-form]').forEach(function(form) {
    var success = form.parentElement.querySelector('[data-form-success]');

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      var nameEl    = form.querySelector('[name="name"]');
      var emailEl   = form.querySelector('[name="email"]');
      var messageEl = form.querySelector('[name="message"]');
      var serviceEl = form.querySelector('[name="service"]');
      var subjectEl = form.querySelector('[name="subject"]');
      var companyEl = form.querySelector('[name="company"]');
      var budgetEl  = form.querySelector('[name="budget"]');
      var timelineEl= form.querySelector('[name="timeline"]');

      var name    = nameEl    ? nameEl.value.trim()    : '';
      var email   = emailEl   ? emailEl.value.trim()   : '';
      var message = messageEl ? messageEl.value.trim() : '';

      // Validate required fields
      if (!name) {
        showFormError(form, 'Please enter your name.');
        nameEl && nameEl.focus();
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError(form, 'Please enter a valid email address.');
        emailEl && emailEl.focus();
        return;
      }
      if (serviceEl && !serviceEl.value) {
        showFormError(form, 'Please select the service you need.');
        serviceEl.focus();
        return;
      }
      if (!message) {
        showFormError(form, 'Please enter your message.');
        messageEl && messageEl.focus();
        return;
      }

      // Build a mailto: URI — the browser's mail client sends the actual email.
      // This is intentionally honest: no fake success, no phantom requests.
      var service  = serviceEl  ? serviceEl.value  : '';
      var subject  = subjectEl  ? subjectEl.value  : '';
      var company  = companyEl  ? companyEl.value  : '';
      var budget   = budgetEl   ? budgetEl.value   : '';
      var timeline = timelineEl ? timelineEl.value : '';

      var mailSubject = subject
        ? encodeURIComponent(subject)
        : encodeURIComponent('Portfolio Enquiry from ' + name + (service ? ' — ' + service : ''));

      var body = 'From: ' + name + '\n'
        + 'Email: ' + email + '\n'
        + (company  ? 'Company: '  + company  + '\n' : '')
        + (service  ? 'Service: '  + service  + '\n' : '')
        + (budget   ? 'Budget: '   + budget   + '\n' : '')
        + (timeline ? 'Timeline: ' + timeline + '\n' : '')
        + '\n'
        + message;

      var mailto = 'mailto:spikeysiva@gmail.com'
        + '?subject=' + mailSubject
        + '&body='    + encodeURIComponent(body);

      // Open mail client. If it fails (no default mail app), show a helpful
      // fallback message directing user to email directly.
      try {
        window.location.href = mailto;
        // Show a note — NOT a success message, because we cannot confirm delivery
        showFormNote(form, success,
          'Your mail client should open now. If it did not, please email ' +
          '<a href="mailto:spikeysiva@gmail.com" style="color:var(--yellow)">spikeysiva@gmail.com</a> directly.'
        );
      } catch (err) {
        showFormError(form,
          'Could not open your mail client. Please email spikeysiva@gmail.com directly.'
        );
      }
    });
  });

  function showFormError(form, msg) {
    var err = form.querySelector('.form-error');
    if (!err) {
      err = document.createElement('p');
      err.className = 'form-error';
      err.style.cssText = 'color:var(--red);font-size:0.82rem;margin-bottom:12px;padding:10px 14px;background:rgba(232,62,53,0.08);border-radius:4px;border:1px solid rgba(232,62,53,0.2);';
      form.prepend(err);
    }
    err.textContent = msg;
    err.setAttribute('role', 'alert');
    setTimeout(function() { if (err.parentElement) err.remove(); }, 6000);
  }

  function showFormNote(form, successEl, html) {
    if (successEl) {
      successEl.innerHTML = html;
      successEl.style.display = 'block';
      successEl.setAttribute('role', 'status');
      successEl.focus();
    } else {
      var note = document.createElement('p');
      note.style.cssText = 'color:var(--text-off-white);font-size:0.85rem;margin-top:14px;padding:12px 14px;background:rgba(255,212,0,0.07);border-radius:4px;border:1px solid rgba(255,212,0,0.15);';
      note.setAttribute('role', 'status');
      note.innerHTML = html;
      form.after(note);
    }
  }
})();


/* ---- Search ---------------------------------------------- */
(function initSearch() {
  var triggers = document.querySelectorAll('.nav__search');
  if (!triggers.length) return;

  // Build overlay once
  var overlay = document.createElement('div');
  overlay.id = 'search-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Site search');
  overlay.style.cssText = [
    'display:none;position:fixed;inset:0;z-index:10000;',
    'background:rgba(8,8,8,0.97);backdrop-filter:blur(16px);',
    'flex-direction:column;align-items:center;padding:80px 24px 40px;',
    'opacity:0;transition:opacity 0.25s ease;'
  ].join('');

  overlay.innerHTML = [
    '<button id="search-close" aria-label="Close search" style="',
      'position:absolute;top:20px;right:24px;background:none;border:none;',
      'color:#F7F5F0;font-size:1.8rem;cursor:pointer;line-height:1;padding:4px 8px;">✕</button>',
    '<div style="width:100%;max-width:640px;">',
      '<div style="position:relative;margin-bottom:28px;">',
        '<svg style="position:absolute;left:16px;top:50%;transform:translateY(-50%);" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(247,245,240,0.4)" stroke-width="2" stroke-linecap="round" aria-hidden="true">',
          '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
        '</svg>',
        '<input id="search-input" type="search" placeholder="Search pages, services, sections…"',
          ' autocomplete="off" aria-label="Search site" style="',
          'width:100%;background:rgba(255,255,255,0.05);border:1.5px solid rgba(255,255,255,0.15);',
          'border-radius:6px;padding:14px 16px 14px 48px;font-family:Space Grotesk,sans-serif;',
          'font-size:1rem;color:#F7F5F0;outline:none;"/>',
      '</div>',
      '<ul id="search-results" role="listbox" style="list-style:none;display:flex;flex-direction:column;gap:4px;"></ul>',
      '<p id="search-hint" style="font-size:0.8rem;color:rgba(247,245,240,0.3);margin-top:16px;">',
        'Type to search pages and sections.',
      '</p>',
    '</div>'
  ].join('');
  document.body.appendChild(overlay);

  // Index of searchable items — built from nav links + section headings
  var index = [
    { label: 'Home',          url: (window.location.pathname.includes('/pages/') ? '../' : '') + 'index.html',           desc: 'Portfolio homepage' },
    { label: 'About',         url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'about.html',        desc: 'About Spikey Siva' },
    { label: 'Projects',      url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'projects.html',     desc: 'All design projects' },
    { label: 'Services',      url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html',     desc: 'Graphic design, video editing, branding…' },
    { label: 'Gallery',       url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'gallery.html',      desc: 'Design gallery' },
    { label: 'Contact',       url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'contact.html',      desc: 'Start a project' },
    { label: 'Graphic Design',    url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html#graphic-design',  desc: 'Service: posters, flyers, ads' },
    { label: 'Video Editing',     url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html#video-editing',   desc: 'Service: YouTube, reels, promo' },
    { label: 'Motion Graphics',   url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html#motion-graphics', desc: 'Service: After Effects animations' },
    { label: 'Brand Identity',    url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html#brand-identity',  desc: 'Service: logos, guidelines, systems' },
    { label: 'Social Media Design',url:(window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html#social-media',   desc: 'Service: carousels, thumbnails, stories' },
    { label: 'Packaging Design',  url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'services.html#packaging',      desc: 'Service: labels, boxes, print-ready' },
    { label: 'Work Experience',   url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'about.html#experience',        desc: 'Freelance on Fiverr' },
    { label: 'Education',         url: (window.location.pathname.includes('/pages/') ? '' : 'pages/') + 'about.html#education',         desc: 'Self-taught via YouTube' },
  ];

  var input   = overlay.querySelector('#search-input');
  var results = overlay.querySelector('#search-results');
  var hint    = overlay.querySelector('#search-hint');
  var closeBtn= overlay.querySelector('#search-close');

  function open() {
    overlay.style.display = 'flex';
    requestAnimationFrame(function() { overlay.style.opacity = '1'; });
    input.value = '';
    results.innerHTML = '';
    hint.style.display = 'block';
    input.focus();
    document.body.style.overflow = 'hidden';
  }

  function close() {
    overlay.style.opacity = '0';
    document.body.style.overflow = '';
    setTimeout(function() { overlay.style.display = 'none'; }, 260);
    // Return focus to trigger
    var t = document.querySelector('.nav__search');
    if (t) t.focus();
  }

  triggers.forEach(function(t) { t.addEventListener('click', open); });
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && overlay.style.display === 'flex') close();
  });

  input.addEventListener('input', function() {
    var q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!q) { hint.style.display = 'block'; return; }
    hint.style.display = 'none';
    var matches = index.filter(function(item) {
      return item.label.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
    });
    if (!matches.length) {
      var li = document.createElement('li');
      li.style.cssText = 'color:rgba(247,245,240,0.4);font-size:0.9rem;padding:12px 16px;';
      li.textContent = 'No results for "' + input.value + '"';
      results.appendChild(li);
      return;
    }
    matches.forEach(function(item, i) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.innerHTML = '<a href="' + item.url + '" style="display:flex;flex-direction:column;gap:2px;padding:12px 16px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);transition:background 0.15s;" '
        + 'onmouseover="this.style.background=\'rgba(255,212,0,0.08)\'" onmouseout="this.style.background=\'rgba(255,255,255,0.04)\'">'
        + '<span style="font-family:\'Bebas Neue\',sans-serif;letter-spacing:0.04em;font-size:1rem;color:#F7F5F0;">' + item.label + '</span>'
        + '<span style="font-size:0.78rem;color:rgba(247,245,240,0.45);">' + item.desc + '</span>'
        + '</a>';
      li.querySelector('a').addEventListener('click', close);
      results.appendChild(li);
    });
  });
})();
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

/* ---- Smooth scroll for anchor links ---------------------- */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    var target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
      var top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  });
});
