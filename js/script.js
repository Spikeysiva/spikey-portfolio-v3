// SPIKEY® Portfolio - Interactive JS

// Active nav on scroll
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});

// Project carousel
const track = document.getElementById('projTrack');
const prevBtn = document.querySelector('.proj-arrow--prev');
const nextBtn = document.querySelector('.proj-arrow--next');
const tdots   = document.querySelectorAll('.tdot');
let trackIdx  = 0;
const cardW   = () => (track?.querySelector('.proj-card')?.offsetWidth || 108) + 10;

if (track && prevBtn && nextBtn) {
  nextBtn.addEventListener('click', () => {
    const max = track.children.length - 1;
    trackIdx = Math.min(trackIdx + 1, max);
    track.scrollTo({ left: trackIdx * cardW(), behavior: 'smooth' });
    updateTdots();
  });
  prevBtn.addEventListener('click', () => {
    trackIdx = Math.max(trackIdx - 1, 0);
    track.scrollTo({ left: trackIdx * cardW(), behavior: 'smooth' });
    updateTdots();
  });
}
function updateTdots() {
  tdots.forEach((d, i) => d.classList.toggle('tdot--active', i === trackIdx));
}
tdots.forEach((d, i) => {
  d.addEventListener('click', () => {
    trackIdx = i;
    track?.scrollTo({ left: trackIdx * cardW(), behavior: 'smooth' });
    updateTdots();
  });
});

// Smooth nav scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// CTA arrow
document.querySelector('.cta-arrow-btn')?.addEventListener('click', () => {
  document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
});

console.log('%cSPIKEY® Portfolio loaded ✦', 'color:#d4e835;font-size:16px;font-weight:900;');
