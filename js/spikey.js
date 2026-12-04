/* ═══════════════════════════════════════════════════════
   SPIKEY® — Interactive Portfolio JavaScript
   ═══════════════════════════════════════════════════════ */
'use strict';

// ── PROJECT DATA ───────────────────────────────────────
const PROJECTS = {
  brand: {
    title: 'SPIKEY® Brand Identity',
    category: 'brand',
    catLabel: 'Brand Identity',
    deliverables: ['Primary logo & logo variations','Brand color palette & typography system','Business card & stationery design','Social media templates & brand guide PDF'],
    tools: ['Adobe Illustrator','Adobe Photoshop','Adobe InDesign'],
    process: 'Started with deep brand discovery to understand the SPIKEY vision. Developed 3 concept directions, refined through client feedback, and delivered a full brand identity system ready for print and digital use.',
    svgThumb: `<svg viewBox="0 0 400 240" width="100%"><rect width="400" height="240" fill="#1a1a2e"/><rect x="60" y="40" width="280" height="180" fill="#16213e"/><rect x="80" y="60" width="60" height="80" fill="#0f3460" opacity=".8"/><rect x="160" y="60" width="60" height="80" fill="#0f3460" opacity=".8"/><rect x="240" y="60" width="60" height="80" fill="#0f3460" opacity=".8"/><rect x="100" y="100" width="200" height="36" rx="4" fill="#111" opacity=".9"/><text x="200" y="124" text-anchor="middle" font-family="Anton,sans-serif" font-size="22" fill="#f5f0e5" letter-spacing="4">SPIKEY®</text><rect x="0" y="200" width="400" height="40" fill="#0d0d0d"/></svg>`
  },
  packaging: {
    title: 'Packaging Design',
    category: 'packaging',
    catLabel: 'Packaging',
    deliverables: ['Product box dieline & structural layout','Print-ready artwork files (CMYK, 300dpi)','Mockup photography composite','Label design variants for different SKUs'],
    tools: ['Adobe Illustrator','Adobe Photoshop','CorelDRAW'],
    process: 'Researched competitor packaging and retailer shelf aesthetics. Created structural dielines, then built the artwork in layers for clean production handoff. Final mockups delivered for client presentation.',
    svgThumb: `<svg viewBox="0 0 400 240" width="100%"><rect width="400" height="240" fill="#f8f4f0"/><rect x="130" y="40" width="140" height="170" rx="8" fill="white" stroke="#e8e0d8" stroke-width="2"/><rect x="130" y="40" width="140" height="60" rx="8" fill="#e63928"/><text x="200" y="78" text-anchor="middle" font-family="Anton,sans-serif" font-size="14" fill="white" letter-spacing="2">SPIKEY®</text><ellipse cx="200" cy="150" rx="40" ry="30" fill="#f9d4e0" opacity=".8"/></svg>`
  },
  video: {
    title: 'Video Editing',
    category: 'video',
    catLabel: 'Video Editing',
    deliverables: ['YouTube long-form edit (10–20 min)','Instagram reels & YouTube Shorts (cut-downs)','Motion graphic title sequences','Color grading & audio sync'],
    tools: ['Adobe Premiere Pro','Adobe After Effects','DaVinci Resolve','Filmora'],
    process: 'Reviewed all raw footage and scripted a narrative arc. Built the edit in Premiere, added motion graphic elements in After Effects, then finalized color grading in DaVinci Resolve for a cinematic look.',
    svgThumb: `<svg viewBox="0 0 400 240" width="100%"><rect width="400" height="240" fill="#0d1117"/><rect x="20" y="30" width="180" height="110" rx="6" fill="#161b22"/><rect x="210" y="20" width="170" height="130" rx="6" fill="#161b22"/><rect x="30" y="100" width="160" height="30" fill="#0a1628"/><rect x="35" y="104" width="40" height="4" rx="2" fill="#ffe600" opacity=".8"/><rect x="80" y="104" width="30" height="4" rx="2" fill="#e63928" opacity=".8"/><rect x="80" y="150" width="240" height="8" rx="4" fill="#222" opacity=".8"/></svg>`
  }
};

// ── DOM HELPERS ────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);
const off = (el, ev, fn) => el && el.removeEventListener(ev, fn);

// ── TOAST ──────────────────────────────────────────────
let toastTimer;
function showToast(msg, duration = 2200) {
  const t = $('#toast');
  clearTimeout(toastTimer);
  t.textContent = msg;
  t.setAttribute('aria-hidden', 'false');
  t.classList.add('show');
  toastTimer = setTimeout(() => { t.classList.remove('show'); t.setAttribute('aria-hidden','true'); }, duration);
}

// ── NAV ────────────────────────────────────────────────
(function initNav() {
  const nav = $('#site-nav');
  const burger = $('#navBurger');
  const drawer = $('#mobileMenu');
  const drawerClose = $('#drawerClose');
  let lastFocus;

  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    burger.classList.add('open');
    lastFocus = document.activeElement;
    // Trap focus
    const focusable = $$('button, a, [tabindex="0"]', drawer);
    if (focusable[0]) focusable[0].focus();
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    burger.classList.remove('open');
    if (lastFocus) lastFocus.focus();
  }

  on(burger, 'click', () => drawer.classList.contains('open') ? closeDrawer() : openDrawer());
  on(drawerClose, 'click', closeDrawer);
  on(document, 'keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer(); });

  // Scroll-based nav shadow
  const scrollHandler = () => { nav.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', scrollHandler, { passive: true });
  scrollHandler();

  // Active tab tracking via IntersectionObserver
  const sections = { home: $('#home'), about: $('#about'), projects: $('#projects'), services: $('#services'), contact: $('#contact') };
  const allTabs = $$('.nav-tab, .mobile-link');

  function setActiveTab(id) {
    allTabs.forEach(t => {
      const isActive = t.dataset.section === id;
      t.classList.toggle('active', isActive);
      if (isActive) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveTab(e.target.id); });
    }, { rootMargin: `-${nav.offsetHeight + 10}px 0px -60% 0px` });
    Object.values(sections).forEach(s => s && io.observe(s));
  }

  // Smooth scroll on tab/link click
  $$('.nav-tab, .mobile-link').forEach(link => {
    on(link, 'click', e => {
      e.preventDefault();
      const id = link.dataset.section;
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      if (drawer.classList.contains('open')) closeDrawer();
    });
  });
})();

// ── CONTACT MODAL ──────────────────────────────────────
(function initContactModal() {
  const backdrop = $('#contactModalBackdrop');
  const modal = $('#contactModal');
  const closeBtn = $('#contactModalClose');
  const form = $('#contactForm');
  const success = $('#formSuccess');
  const successClose = $('#successClose');
  let lastFocus;

  function openModal(prefillType) {
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    if (prefillType) {
      const sel = $('#cf-type');
      if (sel) sel.value = prefillType;
    }
    setTimeout(() => { const f = $('input, select, textarea, button', modal); if (f) f.focus(); }, 100);
  }
  function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
    // Reset form after close
    setTimeout(() => { form.style.display = ''; success.classList.remove('show'); success.setAttribute('aria-hidden','true'); form.reset(); }, 350);
  }

  // Triggers
  on($('#navCta'), 'click', () => openModal());
  on($('#mobileCtaBtn'), 'click', () => openModal());
  on($('#messageMeBtn'), 'click', () => openModal());
  on(closeBtn, 'click', closeModal);
  on(backdrop, 'click', closeModal);
  on(document, 'keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  // Form submit
  on(form, 'submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.trim();
    const email = data.get('email')?.trim();
    const type = data.get('type');
    const brief = data.get('brief')?.trim();
    if (!name || !email || !type || !brief) { showToast('Please fill in all fields.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email.'); return; }
    // Build mailto link as action
    const subject = encodeURIComponent(`New project enquiry — ${type}`);
    const body = encodeURIComponent(`Hi SPIKEY!\n\nName: ${name}\nEmail: ${email}\nProject type: ${type}\n\nBrief:\n${brief}`);
    window.location.href = `mailto:official.spikey@gmail.com?subject=${subject}&body=${body}`;
    // Show success
    form.style.display = 'none';
    success.classList.add('show');
    success.setAttribute('aria-hidden', 'false');
  });
  on(successClose, 'click', closeModal);

  // Expose for other modules
  window.openContactModal = openModal;
})();

// ── COPY TO CLIPBOARD ──────────────────────────────────
$$('.copyable').forEach(el => {
  const handler = async () => {
    const text = el.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(`Copied: ${text}`); } catch {}
      document.body.removeChild(ta);
    }
  };
  on(el, 'click', handler);
  on(el, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
});

// ── PROJECT MODAL ──────────────────────────────────────
(function initProjectModal() {
  const backdrop = $('#projectModalBackdrop');
  const modal = $('#projectModal');
  const closeBtn = $('#projectModalClose');
  const titleEl = $('#projectModalTitle');
  const bodyEl = $('#projectModalBody');
  const reqBtn = $('#projectRequestBtn');
  let currentProject = null;
  let lastFocus;

  function buildBody(proj) {
    return `
      <div class="proj-modal-section">
        <div class="proj-placeholder" style="border-radius:8px;overflow:hidden;margin-bottom:16px;aspect-ratio:16/9">${proj.svgThumb}</div>
        <div class="proj-tools">${proj.tools.map(t => `<span class="proj-tool-chip">${t}</span>`).join('')}</div>
      </div>
      <div class="proj-modal-section">
        <h4>Deliverables</h4>
        <ul>${proj.deliverables.map(d => `<li>${d}</li>`).join('')}</ul>
      </div>
      <div class="proj-modal-section">
        <h4>Process</h4>
        <p style="font:.85rem/1.7 'Space Grotesk',sans-serif;color:#333">${proj.process}</p>
      </div>`;
  }

  function openProject(id) {
    const proj = PROJECTS[id];
    if (!proj) return;
    currentProject = id;
    titleEl.textContent = proj.title;
    bodyEl.innerHTML = buildBody(proj);
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 100);
  }
  function closeProject() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  // Triggers — project cards and arrow buttons
  $$('.proj-card, .proj-arrow-btn').forEach(el => {
    on(el, 'click', e => {
      const card = el.closest('.proj-card') || el.closest('[data-project]');
      if (!card) return;
      const id = card.dataset.project;
      if (id) { e.stopPropagation(); openProject(id); }
    });
    on(el, 'keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });

  on(closeBtn, 'click', closeProject);
  on(backdrop, 'click', closeProject);
  on(document, 'keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeProject(); });

  on(reqBtn, 'click', () => {
    closeProject();
    if (window.openContactModal) window.openContactModal(currentProject);
  });
})();

// ── ALL PROJECTS MODAL ─────────────────────────────────
(function initAllProjects() {
  const backdrop = $('#allProjectsBackdrop');
  const modal = $('#allProjectsModal');
  const closeBtn = $('#allProjectsClose');
  const grid = $('#allProjectsGrid');
  const filterBtns = $$('.filter-btn');
  let lastFocus;

  function buildGrid() {
    if (grid.children.length) return;
    Object.entries(PROJECTS).forEach(([id, proj]) => {
      const item = document.createElement('div');
      item.className = 'all-proj-item';
      item.dataset.cat = proj.category;
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', proj.title);
      item.innerHTML = `<div class="all-proj-thumb">${proj.svgThumb}</div><div class="all-proj-label">${proj.title}</div>`;
      on(item, 'click', () => { closeAll(); if (window._openProject) window._openProject(id); });
      on(item, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); } });
      grid.appendChild(item);
    });
  }

  function openAll() {
    buildGrid();
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 100);
  }
  function closeAll() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  on($('#viewAllBtn'), 'click', openAll);
  on(closeBtn, 'click', closeAll);
  on(backdrop, 'click', closeAll);
  on(document, 'keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeAll(); });

  // Filter
  filterBtns.forEach(btn => {
    on(btn, 'click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      $$('.all-proj-item', grid).forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.hidden = !show;
      });
    });
  });
})();

// ── SCROLL REVEAL ──────────────────────────────────────
(function initReveal() {
  const els = $$('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('vis'));
    return;
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { els.forEach(el => el.classList.add('vis')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ── EXPERTISE TAG INTERACTION ──────────────────────────
$$('.exp-tag').forEach(tag => {
  on(tag, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showToast(`${tag.dataset.skill || 'skill'} — click to explore related work`); } });
});

// ── PAPER TILT EFFECT ─────────────────────────────────
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced) {
  $$('.proj-card').forEach(card => {
    on(card, 'mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-6px) rotate(${x * 3}deg) rotateX(${-y * 4}deg)`;
    });
    on(card, 'mouseleave', () => { card.style.transform = ''; });
  });
}

// ── GLOBAL PROJECT OPEN HOOK ───────────────────────────
// So all-projects items can open the detail modal
window._openProject = id => {
  const backdrop = $('#projectModalBackdrop');
  const modal = $('#projectModal');
  const titleEl = $('#projectModalTitle');
  const bodyEl = $('#projectModalBody');
  const reqBtn = $('#projectRequestBtn');
  const proj = PROJECTS[id];
  if (!proj) return;
  titleEl.textContent = proj.title;
  bodyEl.innerHTML = `<div class="proj-modal-section"><div class="proj-placeholder" style="border-radius:8px;overflow:hidden;margin-bottom:16px;aspect-ratio:16/9">${proj.svgThumb}</div><div class="proj-tools">${proj.tools.map(t=>`<span class="proj-tool-chip">${t}</span>`).join('')}</div></div><div class="proj-modal-section"><h4>Deliverables</h4><ul>${proj.deliverables.map(d=>`<li>${d}</li>`).join('')}</ul></div><div class="proj-modal-section"><h4>Process</h4><p style="font:.85rem/1.7 'Space Grotesk',sans-serif;color:#333">${proj.process}</p></div>`;
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

// ── TOOLTIP / POPUP POSITIONING ──────────────────────
// Position tooltips dynamically so they never overflow the viewport
(function initTooltips() {
  function positionTooltip(anchor, tooltip) {
    const r = anchor.getBoundingClientRect();
    tooltip.style.display = 'block';
    const tw = tooltip.offsetWidth;
    const th = tooltip.offsetHeight;
    let left = r.left + r.width / 2 - tw / 2;
    let top = r.top - th - 10;
    // Clamp to viewport
    if (left < 6) left = 6;
    if (left + tw > window.innerWidth - 6) left = window.innerWidth - tw - 6;
    if (top < 6) top = r.bottom + 8;
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
  }

  $$('.exp-tag').forEach(tag => {
    const tip = $('.exp-tooltip', tag);
    if (!tip) return;
    on(tag, 'mouseenter', () => positionTooltip(tag, tip));
    on(tag, 'mouseleave', () => { tip.style.display = 'none'; });
    on(tag, 'focus', () => positionTooltip(tag, tip));
    on(tag, 'blur', () => { tip.style.display = 'none'; });
  });

  $$('.skill-tile').forEach(tile => {
    const pop = $('.skill-popup', tile);
    if (!pop) return;
    on(tile, 'mouseenter', () => positionTooltip(tile, pop));
    on(tile, 'mouseleave', () => { if (!tile.classList.contains('active')) pop.style.display = 'none'; });
    on(tile, 'click', () => {
      const wasActive = tile.classList.contains('active');
      $$('.skill-tile').forEach(t => { t.classList.remove('active'); const p = $('.skill-popup', t); if (p) p.style.display = 'none'; });
      if (!wasActive) { tile.classList.add('active'); positionTooltip(tile, pop); }
    });
    on(tile, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tile.click(); } });
  });
})();
