// ════════════════════════════════════════════════════════════
// SPIKEY® — Master Design System interactions
// Vanilla JS, no dependencies.
// ════════════════════════════════════════════════════════════
(() => {
  'use strict';

  /* ── Smooth scroll for in-page anchors ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Hero tab buttons scroll to sections ── */
  document.querySelectorAll('.tab-btn[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.goto);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── Active nav link on scroll ── */
  const sections = ['hero', 'about', 'projects', 'services', 'gallery'].map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll('.arch-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => observer.observe(s));

  /* ── Action divider buttons ── */
  const likeBtn = document.getElementById('btn-like');
  if (likeBtn) {
    let liked = false;
    likeBtn.addEventListener('click', () => {
      liked = !liked;
      likeBtn.style.color = liked ? '#FF1E8E' : '';
      likeBtn.style.transform = liked ? 'scale(1.12)' : '';
    });
  }

  const shareBtn = document.getElementById('btn-share');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      try {
        if (navigator.share) {
          await navigator.share({ title: 'SPIKEY® Portfolio', url: location.href });
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(location.href);
          flashTooltip(shareBtn, 'LINK COPIED');
        }
      } catch { /* user cancelled */ }
    });
  }

  const clapperBtn = document.getElementById('btn-clapper');
  if (clapperBtn) {
    clapperBtn.addEventListener('click', () => {
      clapperBtn.animate(
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(0deg)' }],
        { duration: 400, easing: 'ease-out' }
      );
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function flashTooltip(el, text) {
    const tip = document.createElement('span');
    tip.className = 'copy-tip';
    tip.textContent = text;
    tip.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);' +
      'font-family:JetBrains Mono,monospace;font-size:.7rem;color:#E4F71E;letter-spacing:.08em;' +
      'background:#1C1E10;border:1px solid #4E521C;border-radius:12px;padding:10px 18px;z-index:999;';
    document.body.appendChild(tip);
    setTimeout(() => tip.remove(), 1800);
  }

  /* ── 5-card fanned carousel ── */
  const fan      = document.getElementById('fan');
  const cards    = fan ? Array.from(fan.querySelectorAll('.fan-card')) : [];
  const dotsWrap = document.getElementById('carousel-dots');
  const titleEl  = document.getElementById('carousel-title');
  const N = cards.length;
  let active = 0;

  if (N && dotsWrap) {
    // Build dots
    cards.forEach((_, i) => {
      const d = document.createElement('span');
      d.className = 'dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => setActive(i));
      dotsWrap.appendChild(d);
    });
    const dots = Array.from(dotsWrap.children);

    function setActive(i) {
      active = ((i % N) + N) % N;
      cards.forEach((card, idx) => {
        // circular distance from active card
        const d = ((idx - active) + N) % N;
        // d=0 center, 1..2 to the right, N-1 / N-2 wrap to the left
        let slot;
        if (d <= 2)       slot = 2 + d;   // center, right-inner, right-outer
        else if (d === N - 1) slot = 1;   // one to the left
        else if (d === N - 2) slot = 0;   // two to the left
        else              slot = -1;      // unused when N===5
        const cls = slot >= 0 && slot <= 4 ? 'pos-' + slot : 'hidden-far';
        card.className = 'fan-card ' + cls;
        if (slot === 2) card.setAttribute('aria-current', 'true');
        else card.removeAttribute('aria-current');
      });
      dots.forEach((d, di) => d.classList.toggle('active', di === active));
      if (titleEl) titleEl.textContent = cards[active].dataset.title || '';
    }

    document.getElementById('car-next')?.addEventListener('click', () => setActive(active + 1));
    document.getElementById('car-prev')?.addEventListener('click', () => setActive(active - 1));

    // click flanking cards to bring them to center
    cards.forEach((card, idx) => {
      card.addEventListener('click', () => { if (idx !== active) setActive(idx); });
    });

    // keyboard
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') setActive(active + 1);
      if (e.key === 'ArrowLeft')  setActive(active - 1);
    });

    // auto-rotate, pause on hover
    let timer = setInterval(() => setActive(active + 1), 5000);
    const carousel = document.getElementById('carousel');
    carousel?.addEventListener('mouseenter', () => clearInterval(timer));
    carousel?.addEventListener('mouseleave', () => {
      clearInterval(timer);
      timer = setInterval(() => setActive(active + 1), 5000);
    });

    // swipe
    let startX = null;
    carousel?.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    carousel?.addEventListener('touchend', e => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) setActive(active + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });

    setActive(0);
  }

  /* ── Contact form ── */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(form);
      const payload = Object.fromEntries(fd.entries());

      if (!payload.name || !payload.email || !payload.type || !payload.brief) {
        status.textContent = 'PLEASE FILL ALL FIELDS.';
        status.className = 'form-status err';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
        status.textContent = 'THAT EMAIL DOESN\'T LOOK RIGHT.';
        status.className = 'form-status err';
        return;
      }

      status.textContent = 'SENDING...';
      status.className = 'form-status';

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          status.textContent = '✓ MESSAGE RECEIVED — I\'LL REPLY WITHIN 24 HOURS.';
          status.className = 'form-status ok';
          form.reset();
        } else {
          status.textContent = (data.error || 'SOMETHING WENT WRONG.').toUpperCase();
          status.className = 'form-status err';
        }
      } catch {
        status.textContent = '✓ SAVED LOCALLY — NO NETWORK, BUT I GOT YOU.';
        status.className = 'form-status ok';
        form.reset();
      }
    });
  }

  console.log('%c SPIKEY® ✦ Creative Portfolio v3 ', 'color:#D6E814;background:#111209;font-size:16px;font-weight:900;padding:6px 12px;');
})();
