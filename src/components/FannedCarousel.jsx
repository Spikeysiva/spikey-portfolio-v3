import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Folder, Play, ArrowUpRight } from 'lucide-react';

export const PROJECTS = [
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    category: 'Branding & Visual System',
    description: 'Complete visual identity, custom typography, and neon-accented brand guidelines.',
    tags: ['Logo', 'Guidelines', 'Mockups'],
    accent: '#FF1E8E',
    artType: 'statue',
    // ── extra fields used by CaseStudyModal ──
    subtitle: 'Neon Market Co.',
    type: 'Branding',
    year: '2026',
    bg: 'radial-gradient(circle at 50% 35%,#3E2A35 0%,#121015 100%)',
    border: '#FF1E8E',
    glyph: '◆',
  },
  {
    id: 'poster-design',
    title: 'Poster Design',
    category: 'Print & Key Art',
    description: 'High-contrast kinetic wave posters and experimental editorial layouts.',
    tags: ['Typography', 'Print', 'Illustration'],
    accent: '#448AFF',
    artType: 'waves',
    subtitle: 'Acid Series Vol. 2',
    type: 'Print Design',
    year: '2026',
    bg: 'linear-gradient(135deg,#14161D 0%,#1A1D2A 100%)',
    border: '#448AFF',
    glyph: '✂',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    category: 'Motion & VFX Reel',
    description: 'High-energy commercial cuts, color grading, and 3D compositing.',
    tags: ['Premiere Pro', 'After Effects', 'DaVinci'],
    accent: '#FF6B1A',
    artType: 'astronaut',
    subtitle: 'Motion Cut Reel',
    type: 'Video',
    year: '2026',
    bg: 'radial-gradient(circle at 55% 42%,#7C3AED 0%,#1E1B4B 50%,#0B0D14 100%)',
    border: '#FF6B1A',
    glyph: '▶',
    play: true,
  },
  {
    id: 'packaging-design',
    title: 'Packaging Design',
    category: '3D Structural & Print',
    description: 'Tactile box structures, holographic foils, and shelf-ready retail packaging.',
    tags: ['Illustrator', '3D Mockup', 'Dielines'],
    accent: '#2962FF',
    artType: 'cube',
    subtitle: 'Spice Route Box',
    type: 'Packaging',
    year: '2025',
    bg: 'linear-gradient(135deg,#131620 0%,#0D1020 100%)',
    border: '#2962FF',
    glyph: '⬡',
  },
  {
    id: 'social-media',
    title: 'Social Media',
    category: 'Campaign Visuals',
    description: 'Scroll-stopping carousels, launch teasers, and cohesive grid systems.',
    tags: ['Content', 'Motion', 'Strategy'],
    accent: '#FF8533',
    artType: 'collage',
    subtitle: 'Growth Kit 2026',
    type: 'Digital',
    year: '2026',
    bg: 'linear-gradient(135deg,#15171E 0%,#1A1C26 100%)',
    border: '#FF8533',
    glyph: '✦',
  },
];

/* ── Unique SVG artworks per card ── */
function CardArtwork({ type }) {
  if (type === 'statue') {
    return (
      <svg viewBox="0 0 200 260" className="absolute inset-0 w-full h-full object-cover opacity-90" aria-hidden="true">
        <defs>
          <radialGradient id="statueBg" cx="50%" cy="35%" r="65%">
            <stop offset="0%"   stopColor="#3E2A35" />
            <stop offset="100%" stopColor="#121015" />
          </radialGradient>
        </defs>
        <rect width="200" height="260" fill="url(#statueBg)" />
        <circle cx="100" cy="105" r="46" fill="#7D7579" opacity="0.45" />
        <path d="M68 185 Q100 145 132 185 L142 260 L58 260 Z" fill="#5C5559" opacity="0.5" />
        <rect x="36" y="92" width="128" height="16" rx="2" transform="rotate(-7 100 100)" fill="#FF1E8E" />
      </svg>
    );
  }
  if (type === 'waves') {
    return (
      <svg viewBox="0 0 200 260" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true">
        <rect width="200" height="260" fill="#14161D" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <path
            key={i}
            d={`M-20 ${30 + i * 28} Q 70 ${10 + i * 24}, 120 ${55 + i * 26} T 230 ${40 + i * 28}`}
            fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2.5"
          />
        ))}
        <path d="M-20 86 Q 70 66, 120 111 T 230 96" fill="none" stroke="#448AFF" strokeWidth="3" opacity="0.7" />
      </svg>
    );
  }
  if (type === 'astronaut') {
    return (
      <svg viewBox="0 0 200 260" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true">
        <defs>
          <radialGradient id="astroGlow" cx="55%" cy="42%" r="65%">
            <stop offset="0%"   stopColor="#7C3AED" />
            <stop offset="50%"  stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0B0D14" />
          </radialGradient>
        </defs>
        <rect width="200" height="260" fill="url(#astroGlow)" />
        <circle cx="104" cy="112" r="48" fill="#1E293B" stroke="#448AFF" strokeWidth="3" />
        <ellipse cx="108" cy="112" rx="34" ry="28" fill="#0F172A" stroke="#FF6B1A" strokeWidth="2.5" />
        <path d="M88 100 Q112 92 126 108" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <path d="M56 185 Q100 152 144 185 L156 260 L44 260 Z" fill="#1E293B" />
      </svg>
    );
  }
  if (type === 'cube') {
    return (
      <svg viewBox="0 0 200 260" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true">
        <rect width="200" height="260" fill="#131620" />
        <polygon points="100,48 156,80 156,144 100,176 44,144 44,80" fill="rgba(41,98,255,0.16)" stroke="#448AFF" strokeWidth="2" />
        <polyline points="44,80 100,112 156,80" fill="none" stroke="#FF6B1A" strokeWidth="2" />
        <line x1="100" y1="112" x2="100" y2="176" stroke="#FF6B1A" strokeWidth="2" />
      </svg>
    );
  }
  /* collage */
  return (
    <svg viewBox="0 0 200 260" className="absolute inset-0 w-full h-full object-cover" aria-hidden="true">
      <rect width="200" height="260" fill="#15171E" />
      <rect x="24" y="46"  width="130" height="22" rx="4" transform="rotate(-12 80 55)"  fill="#FF6B1A" />
      <rect x="44" y="96"  width="136" height="22" rx="4" transform="rotate(9 110 105)"  fill="#2962FF" />
      <rect x="28" y="142" width="120" height="18" rx="4" transform="rotate(-6 85 150)"  fill="#F3ECDA" opacity="0.85" />
    </svg>
  );
}

/* ── Component ── */
export default function FannedCarousel({ onOpenProject, onViewAll }) {
  const [activeIndex, setActiveIndex] = useState(2);
  const timerRef = useRef(null);
  const touchX   = useRef(null);
  const N        = PROJECTS.length;

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(
      () => setActiveIndex(a => (a + 1) % N),
      5000
    );
  };

  useEffect(() => { resetTimer(); return () => clearInterval(timerRef.current); }, []);

  const go = dir => {
    setActiveIndex(a => ((a + dir) % N + N) % N);
    resetTimer();
  };

  useEffect(() => {
    const h = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <section id="projects" className="mt-8">

      {/* Header Row */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="inline-flex items-center gap-2 bg-[#FF6B1A] text-[#101218] px-4 py-2 rounded-full text-xs font-extrabold tracking-wider uppercase shadow-md">
          <Folder className="w-3.5 h-3.5" /> FEATURED PROJECTS
        </div>
        <button
          type="button"
          onClick={() => onViewAll ? onViewAll(PROJECTS) : onOpenProject?.(PROJECTS[activeIndex])}
          className="inline-flex items-center gap-1 bg-[#2962FF] hover:bg-[#448AFF] text-white px-4 py-2 rounded-full text-xs font-bold transition shadow-md"
        >
          View All <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Carousel container */}
      <div
        className="relative bg-[#181B24] border border-[#2962FF]/35 rounded-[28px] py-7 px-4 overflow-hidden shadow-2xl"
        onMouseEnter={() => clearInterval(timerRef.current)}
        onMouseLeave={resetTimer}
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {/* Prev */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-[#FF6B1A] hover:bg-[#FF8533] text-[#101218] flex items-center justify-center shadow-lg transition hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next project"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-[#FF6B1A] hover:bg-[#FF8533] text-[#101218] flex items-center justify-center shadow-lg transition hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* 5-Card Fanned Stage */}
        <div className="relative h-[265px] sm:h-[285px] flex items-center justify-center">
          {PROJECTS.map((project, idx) => {
            let offset = idx - activeIndex;
            if (offset > 2)  offset -= N;
            if (offset < -2) offset += N;

            const abs      = Math.abs(offset);
            const isCenter = offset === 0;
            const tx       = offset * 118;
            const ty       = abs * 11;
            const rotate   = offset * 6;
            const scale    = isCenter ? 1.06 : 1 - abs * 0.05;
            const zIndex   = 30 - abs * 6;

            return (
              <div
                key={project.id}
                onClick={() => isCenter
                  ? onOpenProject?.(project)
                  : (setActiveIndex(idx), resetTimer())
                }
                style={{ transform: `translateX(${tx}px) translateY(${ty}px) rotate(${rotate}deg) scale(${scale})`, zIndex }}
                className={`absolute w-[162px] sm:w-[184px] h-[220px] sm:h-[242px] rounded-[22px] p-4 flex flex-col justify-between cursor-pointer select-none overflow-hidden transition-all duration-300 ease-out shadow-[0_18px_36px_rgba(0,0,0,0.65)] ${
                  isCenter
                    ? 'border-[2.5px] border-[#FF6B1A] ring-4 ring-[#2962FF]/25'
                    : 'border border-white/25 hover:border-[#448AFF]'
                }`}
              >
                <CardArtwork type={project.artType} />

                {/* Top: dots + play badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40 block" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40 block" />
                  </div>
                  {isCenter && (
                    <span className="w-7 h-7 rounded-full bg-[#FF6B1A] text-[#101218] flex items-center justify-center shadow">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </span>
                  )}
                </div>

                {/* Bottom: gradient overlay + title */}
                <div className="relative z-10 -mx-4 -mb-4 p-4 pt-8"
                  style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.85) 0%,rgba(0,0,0,0.45) 60%,transparent 100%)' }}>
                  <p className="font-mono text-[0.46rem] tracking-widest uppercase text-white/55 truncate mb-0.5">
                    {project.category}
                  </p>
                  <h3 className="text-white font-extrabold text-xs sm:text-[0.82rem] uppercase leading-tight tracking-wide">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {project.tags.slice(0, 2).map(t => (
                      <span key={t}
                        className="text-[0.42rem] font-mono tracking-wide uppercase rounded-full px-1.5 py-0.5 bg-white/10 text-white/65">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active project label */}
        <p className="text-center font-mono text-[0.72rem] tracking-wide mt-2" style={{ color: '#F5F2E6' }}>
          {PROJECTS[activeIndex].title.toUpperCase()} — {PROJECTS[activeIndex].category.toUpperCase()}
        </p>

        {/* Pagination dots — pill for active */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              aria-label={`Select ${proj.title}`}
              onClick={() => { setActiveIndex(idx); resetTimer(); }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-6 bg-[#FF6B1A] shadow-[0_0_10px_rgba(255,107,26,0.6)]'
                  : 'w-2.5 bg-white/25 hover:bg-[#448AFF]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
