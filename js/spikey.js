/* ═══════════════════════════════════════════════════════
   SPIKEY V3 — Master Interactive JavaScript
   ═══════════════════════════════════════════════════════ */
'use strict';

const $ = (s, ctx = document) => ctx && ctx.querySelector(s);
const $$ = (s, ctx = document) => ctx ? [...ctx.querySelectorAll(s)] : [];
const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);

/* ── PROJECT DATA ─────────────────────────────────────── */
const PROJ = {
  pkg:     { title:'Product Packaging', cat:'Packaging Design', desc:'Custom product packaging with die-cut labels, vibrant colour treatment and print-ready dieline artwork.' },
  poster:  { title:'Event Poster Series', cat:'Print Media', desc:'High-energy event posters designed for maximum visual impact — bold typography, vivid colours and layered textures.' },
  video:   { title:'Promo Video Edit', cat:'Video Editing', desc:'Fast-cut promotional video edit with dynamic motion graphics, colour grading and branded lower thirds.' },
  bloom:   { title:'Bloom Animation', cat:'2D Animation', desc:'Animated floral identity sequence created in After Effects — smooth organic motion and bright pastel palette.' },
  bizcard: { title:'Business Card Identity', cat:'Business Card Design', desc:'Minimal dual-sided business card set with premium spot-UV treatment concept and clean typographic layout.' },
  tote:    { title:'Tote Bag Print Design', cat:'Print Media', desc:'Eco-tote bag with screen-print-ready artwork — bold single-colour graphic with hand-drawn lettering.' },
  social:  { title:'Social Media Campaign', cat:'Social Media Content', desc:'Cohesive 9-post Instagram grid campaign — consistent brand colours, templates and content calendar ready.' },
  brand:   { title:'Complete Brand Identity', cat:'Brand Identity', desc:'Full brand identity system including logo, colour palette, typography, stationery and social media templates.' },
};

const LAB = {
  checker:  { title:'SPIKEY® Checker', desc:'A bold black-and-white checkerboard pattern with the SPIKEY wordmark — exploring contrast and visual tension.' },
  flow:     { title:'Flow Experiment', desc:'Organic wave forms layered over a warm gradient — exploring fluid motion and colour gradients in Illustrator.' },
  messy:    { title:'Messy Experiment', desc:'Expressive text-based composition with intentional imperfection — a study in controlled chaos and bold typography.' },
  floral:   { title:'Floral Experiment', desc:'Colourful petal-based illustration experiment — exploring layered vector shapes and vivid summer palettes.' },
  identity: { title:'SPIKEY® Identity', desc:'A green-and-yellow identity exploration — testing clean, impactful wordmark treatments on a dark background.' },
};

/* ── TOAST ────────────────────────────────────────────── */
let toastTimer;
function showToast(msg, ms = 2400) {
  const t = $('#toast');
  clearTimeout(toastTimer);
  t.textContent = msg;
  t.setAttribute('aria-hidden', 'false');
  t.classList.add('show');
  toastTimer = setTimeout(() => { t.classList.remove('show'); t.setAttribute('aria-hidden', 'true'); }, ms);
}
// Expose on window so interior.js helpers can call it without re-declaring
window.spkToast = showToast;

/* ── THEME TOGGLE ─────────────────────────────────────── */
(function initTheme() {
  const btn = $('#themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('spk-theme');
  if (stored) root.dataset.theme = stored;
  const isDark = () => root.dataset.theme === 'dark';
  function update() {
    btn.innerHTML = isDark()
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.4A8.5 8.5 0 0 1 8.6 3.5 8.6 8.6 0 1 0 20.5 15.4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.5 4.5v2M15.5 5.5h2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
    btn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
  }
  update();
  on(btn, 'click', () => { root.dataset.theme = isDark() ? 'light' : 'dark'; localStorage.setItem('spk-theme', root.dataset.theme); update(); });
})();

/* ── NAVIGATION ───────────────────────────────────────── */
(function initNav() {
  const nav = $('#site-nav');
  const burger = $('#navBurger');
  const drawer = $('#mobileMenu');
  const closeBtn = $('#drawerClose');
  let lastFocus;

  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    burger.classList.add('open');
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    setTimeout(() => { const f = $('a, button', drawer); if (f) f.focus(); }, 80);
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    burger.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  on(burger, 'click', () => drawer.classList.contains('open') ? closeDrawer() : openDrawer());
  on(closeBtn, 'click', closeDrawer);
  on(document, 'keydown', e => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
    if (e.key === 'Tab') {
      const focusable = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer)
        .filter(el => el.getClientRects().length);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    }
  });

  // Nav scroll shadow
  on(window, 'scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10), { passive: true });

  // Active section tracking
  const secs = $$('[id^="s-"]');
  const allTabs = $$('.nav-tab, .mobile-link, .sp-dot');
  function setActive(id) {
    allTabs.forEach(el => {
      // Interior-page links have no data-sec: keep their document-level
      // active state and allow the browser to follow their href normally.
      if (!el.dataset.sec) return;
      const isActive = el.dataset.sec === id;
      el.classList.toggle('active', isActive);
      if (el.classList.contains('nav-tab') || el.classList.contains('mobile-link')) {
        if (isActive) el.setAttribute('aria-current', 'page');
        else el.removeAttribute('aria-current');
      }
    });
  }
  function updateActiveSection() {
    if (window.scrollY < 80) {
      setActive('s-hero');
      return;
    }
    const activationLine = nav.offsetHeight + 24;
    const candidates = secs.map(section => ({
      section,
      rect: section.getBoundingClientRect()
    })).filter(item =>
      item.rect.top <= activationLine && item.rect.bottom > activationLine
    ).sort((a, b) => b.rect.top - a.rect.top);
    if (candidates.length) setActive(candidates[0].section.id);
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(() => updateActiveSection(), {
      rootMargin: `-${nav.offsetHeight + 20}px 0px -55% 0px`
    });
    secs.forEach(section => io.observe(section));
  }
  on(window, 'scroll', updateActiveSection, { passive: true });
  updateActiveSection();

  // Smooth scroll on click
  $$('.nav-tab, .mobile-link, .sp-dot').forEach(el => {
    on(el, 'click', e => {
      // Links without section IDs are normal cross-page links on interior
      // pages; do not cancel the browser's navigation for those anchors.
      if (!el.dataset.sec && el.dataset.contact !== 'true') return;
      e.preventDefault();
      if (el.dataset.contact === 'true') {
        openContact();
      } else {
        const id = el.dataset.sec;
        setActive(id);
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (drawer.classList.contains('open')) closeDrawer();
    });
  });

  // Back to top
  const btt = $('#backTop');
  on(window, 'scroll', () => btt.classList.toggle('show', window.scrollY > 500), { passive: true });
  on(btt, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── MODAL HELPERS ────────────────────────────────────── */
function openModal(backdropId, modalId) {
  const bd = $('#' + backdropId), mo = $('#' + modalId);
  bd.classList.add('open'); bd.setAttribute('aria-hidden', 'false');
  mo.classList.add('open'); mo.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => { const f = $('button, [tabindex="0"]', mo); if (f) f.focus(); }, 100);
}
function closeModal(backdropId, modalId, lastFocus) {
  const bd = $('#' + backdropId), mo = $('#' + modalId);
  bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true');
  mo.classList.remove('open'); mo.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
function setupModal(backdropId, modalId, closeBtnId) {
  let lf;
  const open = () => { lf = document.activeElement; openModal(backdropId, modalId); };
  const close = () => closeModal(backdropId, modalId, lf);
  on($('#' + closeBtnId), 'click', close);
  on($('#' + backdropId), 'click', close);
  on(document, 'keydown', e => {
    const mo = $('#' + modalId);
    if (!mo || !mo.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', mo)
        .filter(el => el.getClientRects().length);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !mo.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !mo.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    }
  });
  return { open, close };
}

/* ── CONTACT MODAL ────────────────────────────────────── */
const contactModal = setupModal('contactBackdrop', 'contactModal', 'contactClose');

function openContact(prefill) {
  contactModal.open();
  if (prefill) { const sel = $('#cf-type'); if (sel) sel.value = prefill; }
}

['navCta', 'mobileCtaBtn', 'messageMeBtn', 'v2HeroChat'].forEach(id => on($('#' + id), 'click', () => openContact()));

on($('#contactForm'), 'submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const name = fd.get('name')?.trim(), email = fd.get('email')?.trim(), type = fd.get('type'), brief = fd.get('brief')?.trim();
  if (!name || !email || !type || !brief) { showToast('Please fill in all fields.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email.'); return; }
  const subj = encodeURIComponent(`New enquiry — ${type}`);
  const body = encodeURIComponent(`Hi SPIKEY!\n\nName: ${name}\nEmail: ${email}\nType: ${type}\n\nBrief:\n${brief}`);
  window.location.href = `mailto:official.spikey@gmail.com?subject=${subj}&body=${body}`;
  $('#contactForm').style.display = 'none';
  const suc = $('#formSuccess');
  suc.classList.add('show'); suc.setAttribute('aria-hidden', 'false');
});
on($('#successClose'), 'click', () => {
  contactModal.close();
  setTimeout(() => { $('#contactForm').style.display = ''; $('#formSuccess').classList.remove('show'); $('#contactForm').reset(); }, 350);
});

/* ── COPY TO CLIPBOARD ────────────────────────────────── */
$$('.copyable').forEach(el => {
  async function doCopy() {
    const text = el.dataset.copy;
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = Object.assign(document.createElement('textarea'), { value: text, style: 'position:fixed;opacity:0' }); document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); }
    showToast(`Copied: ${text}`);
  }
  on(el, 'click', doCopy);
  on(el, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doCopy(); } });
});

/* ── EXPERTISE CARDS ──────────────────────────────────── */
$$('.exp-card').forEach(card => {
  const tip = $('.exp-card__tip', card);
  if (tip) {
    on(card, 'mouseenter', () => {
      const r = card.getBoundingClientRect();
      tip.style.display = 'block';
      tip.style.left = Math.min(r.left + r.width / 2 - tip.offsetWidth / 2, window.innerWidth - tip.offsetWidth - 6) + 'px';
      tip.style.top = (r.top - tip.offsetHeight - 8) + 'px';
    });
    on(card, 'mouseleave', () => { tip.style.display = 'none'; });
  }
  on(card, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showToast(`${card.dataset.skill} — service category`); } });
  on(card, 'click', () => openContact(card.dataset.skill));
});

/* ── PROJECT GRID + FILTER ────────────────────────────── */
(function initProjects() {
  const grid = $('#projGrid');
  if (!grid) return;
  const cards = $$('.proj-card', grid);
  const dotsWrap = $('#carouselDots');
  let currentFilter = 'all';

  function visibleCards() {
    return cards.filter(card => !card.hidden);
  }
  function renderPage() {
    // The reference uses a four-by-two project collage, not a paginated carousel.
    cards.forEach(card => {
      card.style.display = card.hidden ? 'none' : '';
    });
  }
  function buildDots() {
    if (dotsWrap) dotsWrap.replaceChildren();
  }
  function prevPage() {
    const first = visibleCards()[0];
    if (first) {
      first.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      first.focus({ preventScroll: true });
    }
  }
  function nextPage() {
    const visible = visibleCards();
    const last = visible[visible.length - 1];
    if (last) {
      last.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      last.focus({ preventScroll: true });
    }
  }

  on($('#projPrev'), 'click', prevPage);
  on($('#projNext'), 'click', nextPage);
  on(window, 'resize', renderPage, { passive: true });

  $$('.filter-btn').forEach(btn => {
    on(btn, 'click', () => {
      $$('.filter-btn').forEach(button => {
        button.classList.remove('active');
        button.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      currentFilter = btn.dataset.filter || 'all';
      cards.forEach(card => {
        card.hidden = !(currentFilter === 'all' || card.dataset.cat === currentFilter);
      });
      renderPage();
      buildDots();
    });
  });

  // Show all eight cards on first load, matching the reference composition.
  cards.forEach(card => { card.hidden = false; });
  renderPage();
  buildDots();

  const projModal = setupModal('projBackdrop', 'projModal', 'projClose');
  cards.forEach(card => {
    function openProjDetail(e) {
      if (e.target.closest('.proj-card__footer') && !e.target.closest('.circle-arrow')) return;
      const proj = PROJ[card.dataset.proj];
      if (!proj) return;
      $('#projModalTitle').textContent = proj.title;
      $('#projModalTags').innerHTML = `<span class="proj-modal-tag">${proj.cat}</span>`;
      $('#projModalDesc').textContent = proj.desc;
      const img = $('#projModalImg');
      const clone = $('.proj-card__img', card).cloneNode(true);
      clone.style.cssText = '';
      img.innerHTML = '';
      img.appendChild(clone);
      projModal.open();
    }
    on(card, 'click', openProjDetail);
    on(card, 'keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjDetail(e);
      }
    });
  });
  on($('#projRequestBtn'), 'click', () => {
    projModal.close();
    setTimeout(() => openContact(), 350);
  });
})();

/* ── TOOL TIPS ────────────────────────────────────────── */
$$('.tool-item').forEach(item => {
  const tip = $('.tool-tip', item);
  if (!tip) return;
  on(item, 'mouseenter', () => {
    const r = item.getBoundingClientRect();
    tip.style.display = 'block';
    tip.style.left = Math.min(r.left + r.width / 2 - tip.offsetWidth / 2, window.innerWidth - tip.offsetWidth - 6) + 'px';
    tip.style.top = (r.top - tip.offsetHeight - 8) + 'px';
  });
  on(item, 'mouseleave', () => { tip.style.display = 'none'; });
  on(item, 'keydown', e => { if (e.key === 'Enter') showToast(item.dataset.tool + ' — ' + (tip.textContent || '')); });
});

/* ── LAB PANELS ───────────────────────────────────────── */
(function initLab() {
  const row = $('#labRow');
  if (!row) return; // not on homepage
  const labModal = setupModal('labBackdrop', 'labModal', 'labClose');

  on($('#labPrev'), 'click', () => { row.scrollBy({ left: -220, behavior: 'smooth' }); });
  on($('#labNext'), 'click', () => { row.scrollBy({ left: 220, behavior: 'smooth' }); });

  $$('.lab-panel').forEach(panel => {
    function openLabDetail() {
      const lab = LAB[panel.dataset.lab];
      if (!lab) return;
      $('#labModalTitle').textContent = lab.title;
      $('#labModalDesc').textContent = lab.desc;
      const imgEl = $('#labModalImg');
      const clone = $('.lab-ph', panel)?.cloneNode(true);
      imgEl.innerHTML = '';
      if (clone) {
        clone.style.cssText = 'width:100%;height:100%;border-radius:12px;display:flex;align-items:center;justify-content:center';
        imgEl.appendChild(clone);
      }
      labModal.open();
    }
    on(panel, 'click', openLabDetail);
    on(panel, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLabDetail(); } });
  });
})();

/* ── SCROLL REVEAL ────────────────────────────────────── */
(function initReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = $$('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  if (reduced || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('vis')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
  // Enable the hidden-to-visible CSS state only after the reveal observer
  // is successfully attached. With JS disabled, content stays visible.
  document.documentElement.classList.add('motion-ready');
})();

/* ── PAPER TILT ───────────────────────────────────────── */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  $$('.proj-card, .exp-card, .lab-panel').forEach(el => {
    on(el, 'mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      el.style.transform = `translateY(-4px) rotate(${x * 3}deg) rotateX(${-y * 4}deg)`;
    });
    on(el, 'mouseleave', () => { el.style.transform = ''; });
  });
}
