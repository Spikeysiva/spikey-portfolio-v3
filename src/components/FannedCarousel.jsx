import { useState, useEffect, useRef } from 'react';
import { PROJECTS } from '../tokens';

export default function FannedCarousel({ onProjectClick }) {
  const [active, setActive]  = useState(2);
  const timerRef             = useRef(null);
  const touchX               = useRef(null);
  const N                    = PROJECTS.length;

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setActive(a => (a + 1) % N), 5000);
  };

  useEffect(() => { resetTimer(); return () => clearInterval(timerRef.current); }, []);

  const go = dir => { setActive(a => ((a + dir) % N + N) % N); resetTimer(); };

  useEffect(() => {
    const h = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <section id="projects" className="mt-8">
      {/* Header row */}
      <div className="flex items-center justify-between mb-3.5">
        <div
          className="inline-flex items-center gap-2 font-sans font-extrabold text-[0.8rem] tracking-wide rounded-full px-4 py-2"
          style={{ background: '#EAB816', color: '#111209' }}
        >
          📁 FEATURED PROJECTS
        </div>
        <button
          onClick={() => onProjectClick(PROJECTS[active])}
          className="font-sans font-bold text-[0.8rem] rounded-full px-4 py-2 transition-transform hover:scale-105"
          style={{ background: '#D6E814', color: '#111209', border: 'none', cursor: 'pointer' }}
        >
          View All ↗
        </button>
      </div>

      {/* Carousel box */}
      <div
        className="relative rounded-[28px] overflow-hidden"
        style={{
          background: 'rgba(78,82,28,.45)',
          border: '1.5px solid #6D7226',
          padding: '32px 16px 24px',
        }}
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
        {/* Prev / Next arrows */}
        {[{ dir: -1, side: 'left' }, { dir: 1, side: 'right' }].map(({ dir, side }) => (
          <button
            key={side}
            onClick={() => go(dir)}
            aria-label={dir === -1 ? 'Previous project' : 'Next project'}
            className="absolute top-1/2 -translate-y-1/2 z-40 flex items-center justify-center rounded-full font-bold text-[1.1rem]"
            style={{
              [side]: 14, width: 34, height: 34,
              background: '#D6E814', color: '#111209', border: 'none',
              cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,.4)',
            }}
          >
            {dir === -1 ? '‹' : '›'}
          </button>
        ))}

        {/* Fan stage */}
        <div className="relative flex items-center justify-center" style={{ height: 260 }}>
          {PROJECTS.map((p, i) => {
            const off = i - active;
            const abs = Math.abs(off);
            const isActive = off === 0;
            return (
              <div
                key={p.id}
                className="fan-card"
                onClick={() => isActive ? onProjectClick(p) : (setActive(i), resetTimer())}
                style={{
                  background: p.bgCss,
                  border: isActive
                    ? '2.5px solid #D6E814'
                    : i === 0
                    ? '2px solid #FF1E8E'
                    : '1.5px solid #FFFFFF',
                  transform: `translateX(${off * 128}px) translateY(${abs * 10}px) rotate(${off * 6.5}deg) scale(${isActive ? 1.06 : 1 - abs * 0.05})`,
                  zIndex: 30 - abs * 5,
                  opacity: abs > 2 ? 0 : 1,
                  boxShadow: isActive
                    ? '0 24px 50px rgba(0,0,0,.6),0 0 30px rgba(214,232,20,.15)'
                    : '0 16px 32px rgba(0,0,0,.55)',
                }}
              >
                {/* Play badge on active */}
                {p.hasPlayBadge && (
                  <div
                    className="absolute top-3 right-3 z-[3] flex items-center justify-center rounded-full font-bold text-[0.75rem]"
                    style={{ width: 30, height: 30, background: '#D6E814', color: '#111209' }}
                  >▶</div>
                )}

                {/* Large glyph watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span style={{ fontSize: '3rem', color: 'rgba(255,255,255,.18)', userSelect: 'none' }}>{p.glyph}</span>
                </div>

                {/* Card footer */}
                <div
                  className="relative z-[2] mt-auto pt-2"
                  style={{ borderTop: '1px solid rgba(255,255,255,.1)' }}
                >
                  <h3 className="font-sans font-extrabold text-[0.84rem] leading-tight uppercase text-white"
                    style={{ textShadow: '0 2px 8px rgba(0,0,0,.8)' }}>
                    {p.title.split(' ')[0]}<br />{p.title.split(' ').slice(1).join(' ')}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active project label */}
        <p className="text-center font-pixel text-[0.78rem] mt-3" style={{ color: '#F5F2E6' }}>
          {PROJECTS[active].title.toUpperCase()} — {PROJECTS[active].subtitle.toUpperCase()}
        </p>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); resetTimer(); }}
              aria-label={`Go to slide ${i + 1}`}
              style={{
                width: 9, height: 9, borderRadius: '50%', border: 'none',
                cursor: 'pointer', padding: 0,
                background: i === active ? '#D6E814' : 'rgba(255,255,255,.2)',
                boxShadow: i === active ? '0 0 10px rgba(214,232,20,.6)' : 'none',
                transition: 'background .2s',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
