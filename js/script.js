// ═══════════════════════════════════════════════════════════
// SPIKEY® GAMING CONSOLE PORTFOLIO - INTERACTIVE FEATURES
// ═══════════════════════════════════════════════════════════

// Smooth scroll for navigation
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Update active state
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Projects carousel functionality
const projectsGrid = document.querySelector('.projects-grid');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;
const scrollAmount = 164; // card width + gap

if (prevBtn && nextBtn && projectsGrid) {
  prevBtn.addEventListener('click', () => {
    projectsGrid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    updateDots();
  });

  nextBtn.addEventListener('click', () => {
    projectsGrid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    updateDots();
  });

  // Update dots on scroll
  projectsGrid.addEventListener('scroll', updateDots);
}

function updateDots() {
  if (!projectsGrid) return;
  
  const scrollPercentage = projectsGrid.scrollLeft / (projectsGrid.scrollWidth - projectsGrid.clientWidth);
  const activeDotIndex = Math.round(scrollPercentage * (dots.length - 1));
  
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === activeDotIndex);
  });
}

// Click on dots to navigate
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    if (!projectsGrid) return;
    projectsGrid.scrollTo({ left: scrollAmount * index, behavior: 'smooth' });
  });
});

// Control buttons functionality
const controlPlay = document.querySelector('.control-play');
const controlHeart = document.querySelector('.control-heart');
const controlShare = document.querySelector('.control-share');

if (controlPlay) {
  controlPlay.addEventListener('click', () => {
    alert('▶ Play feature coming soon!');
  });
}

if (controlHeart) {
  controlHeart.addEventListener('click', () => {
    controlHeart.style.transform = 'scale(1.3)';
    setTimeout(() => {
      controlHeart.style.transform = '';
    }, 300);
  });
}

if (controlShare) {
  controlShare.addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({
        title: 'SPIKEY® — Creative Portfolio',
        text: 'Check out SPIKEY\'s creative portfolio!',
        url: window.location.href
      });
    } else {
      alert('Share feature not supported on this browser');
    }
  });
}

// CTA Button
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
  ctaButton.addEventListener('click', () => {
    window.location.href = '#contact'; // Or open contact form
  });
}

// Service cards interaction
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('click', () => {
    const serviceName = card.querySelector('.service-name').textContent;
    console.log(`Selected service: ${serviceName}`);
    // Add your service selection logic here
  });
});

// Project cards interaction
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const projectLabel = card.querySelector('.project-label').textContent;
    console.log(`Selected project: ${projectLabel}`);
    // Add your project detail view logic here
  });
});

// Add scroll-based navbar background
let lastScroll = 0;
const navbar = document.querySelector('.nav-header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.style.top = currentScroll > lastScroll ? '-100px' : '20px';
  } else {
    navbar.style.top = '20px';
  }
  
  lastScroll = currentScroll;
});

// Add parallax effect to monster character
const monster = document.querySelector('.monster-placeholder');
if (monster) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.3;
    monster.style.transform = `translateY(${parallax}px) rotate(${scrolled * 0.05}deg)`;
  });
}

// Loading bar animation
const loadingFill = document.querySelector('.loading-fill');
if (loadingFill) {
  let progress = 75;
  setInterval(() => {
    progress = progress >= 100 ? 75 : progress + 1;
    loadingFill.style.width = `${progress}%`;
  }, 100);
}

// Console log message
console.log('%cSPIKEY® Creative Portfolio', 'color: #d4e835; font-size: 24px; font-weight: bold;');
console.log('%cDesigned with ♥ in Chennai, India', 'color: #e8e0c8; font-size: 14px;');
