// SPIKEY® — Part 1: Navbar + Hero interactions

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Control button effects
document.querySelector('.ctrl-heart')?.addEventListener('click', function() {
  this.style.transform = 'scale(1.25)';
  setTimeout(() => this.style.transform = '', 200);
});

document.querySelector('.ctrl-share')?.addEventListener('click', function() {
  if (navigator.share) {
    navigator.share({ title: 'SPIKEY® Portfolio', url: location.href });
  } else {
    navigator.clipboard?.writeText(location.href);
  }
});

console.log('%c SPIKEY® ✦ Creative Portfolio', 'color:#d4e835;font-size:18px;font-weight:900');
