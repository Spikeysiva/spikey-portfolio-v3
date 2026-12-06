/* SPIKEY V3 — V2 intro interactions.
   Small, dependency-free companion for the centered portrait/orbit layout. */
(() => {
  'use strict';

  const hero = document.querySelector('.v2-intro');
  const stage = document.getElementById('v2PortraitOrbit');
  const handle = document.getElementById('v2OrbitHandle');
  const hint = document.getElementById('v2OrbitHint');
  const holes = document.querySelector('.punch-holes');
  if (!hero || !stage || !handle) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 25 * Math.PI / 180;
  let draggingId = null;
  let hasDragged = false;
  let pointerX = 0;
  let pointerY = 0;

  const geometry = () => {
    const r = stage.getBoundingClientRect();
    return {
      width: r.width,
      height: r.height,
      cx: r.width * 0.5,
      cy: r.height * 0.57,
      rx: r.width * 0.47,
      ry: r.height * 0.22
    };
  };

  const paint = () => {
    const g = geometry();
    const x = g.cx + g.rx * Math.cos(angle);
    const y = g.cy + g.ry * Math.sin(angle);
    handle.style.left = x + 'px';
    handle.style.top = y + 'px';
    const degrees = ((Math.round(angle * 180 / Math.PI) % 360) + 360) % 360;
    handle.setAttribute('aria-valuenow', String(degrees));
    handle.setAttribute('aria-valuetext', degrees + ' degrees');
  };

  const angleFromPointer = (clientX, clientY) => {
    const r = stage.getBoundingClientRect();
    const g = geometry();
    const localX = clientX - r.left;
    const localY = clientY - r.top;
    angle = Math.atan2((localY - g.cy) / g.ry, (localX - g.cx) / g.rx);
    paint();
  };

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    draggingId = event.pointerId;
    handle.setPointerCapture?.(event.pointerId);
    handle.classList.add('is-dragging');
    angleFromPointer(event.clientX, event.clientY);
    if (!hasDragged && hint) hint.classList.add('is-gone');
    hasDragged = true;
  };
  const onPointerMove = (event) => {
    if (draggingId !== event.pointerId) return;
    angleFromPointer(event.clientX, event.clientY);
  };
  const onPointerUp = (event) => {
    if (draggingId !== event.pointerId) return;
    draggingId = null;
    handle.classList.remove('is-dragging');
  };
  const onKeyDown = (event) => {
    const step = Math.PI / 12;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') angle += step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') angle -= step;
    else return;
    event.preventDefault();
    paint();
    if (!hasDragged && hint) hint.classList.add('is-gone');
    hasDragged = true;
  };

  handle.addEventListener('pointerdown', onPointerDown);
  handle.addEventListener('pointermove', onPointerMove);
  handle.addEventListener('pointerup', onPointerUp);
  handle.addEventListener('pointercancel', onPointerUp);
  handle.addEventListener('keydown', onKeyDown);
  window.addEventListener('resize', paint, { passive: true });
  paint();

  if (!reduce) {
    let raf = 0;
    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - r.left) / r.width) * 2 - 1));
      pointerY = Math.max(-1, Math.min(1, ((event.clientY - r.top) / r.height) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(() => {
        hero.style.setProperty('--mx', pointerX.toFixed(3));
        hero.style.setProperty('--my', pointerY.toFixed(3));
        raf = 0;
      });
    };
    const reset = () => {
      pointerX = 0;
      pointerY = 0;
      hero.style.setProperty('--mx', '0');
      hero.style.setProperty('--my', '0');
    };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', reset, { passive: true });
    window.addEventListener('scroll', () => {
      const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight)));
      hero.style.setProperty('--sp', progress.toFixed(3));
    }, { passive: true });
  }

  const setPaperState = () => {
    if (!holes) return;
    holes.classList.toggle('paper-active', window.scrollY > hero.offsetHeight * 0.52);
  };
  window.addEventListener('scroll', setPaperState, { passive: true });
  window.addEventListener('resize', setPaperState, { passive: true });
  setPaperState();
})();