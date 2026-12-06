import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';

const PILL_MODES = {
  Design: { target: '#projects' },
  Edit:   { target: '#projects' },
  Create: { target: '#services' },
  Brand:  { target: '#services' },
};

const SERVICES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

/* ── Tiny HUD SVG helpers ─────────────────────────────── */
function Crosshair({ size = 28, color = 'rgba(41,98,255,0.45)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="5"  stroke={color} strokeWidth="1.2" />
      <circle cx="14" cy="14" r="10" stroke={color} strokeWidth="0.7" strokeDasharray="2 3" />
      <line x1="14" y1="0"  x2="14" y2="8"  stroke={color} strokeWidth="1" />
      <line x1="14" y1="20" x2="14" y2="28" stroke={color} strokeWidth="1" />
      <line x1="0"  y1="14" x2="8"  y2="14" stroke={color} strokeWidth="1" />
      <line x1="20" y1="14" x2="28" y2="14" stroke={color} strokeWidth="1" />
    </svg>
  );
}

function DotMatrix({ cols = 5, rows = 3, color = 'rgba(41,98,255,0.3)' }) {
  return (
    <svg width={cols * 8} height={rows * 8} viewBox={`0 0 ${cols * 8} ${rows * 8}`} aria-hidden="true">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={c * 8 + 4} cy={r * 8 + 4} r="1.2" fill={color} />
        ))
      )}
    </svg>
  );
}

function GuideLines({ color = 'rgba(41,98,255,0.2)' }) {
  return (
    <svg width="48" height="20" viewBox="0 0 48 20" fill="none" aria-hidden="true">
      <line x1="0" y1="4"  x2="44" y2="4"  stroke={color} strokeWidth="0.8" />
      <line x1="0" y1="10" x2="36" y2="10" stroke={color} strokeWidth="0.8" />
      <line x1="0" y1="16" x2="28" y2="16" stroke={color} strokeWidth="0.8" />
    </svg>
  );
}

function FourDots({ color = 'rgba(255,107,26,0.5)' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="4"  cy="4"  r="2" fill={color} />
      <circle cx="16" cy="4"  r="2" fill={color} />
      <circle cx="4"  cy="16" r="2" fill={color} />
      <circle cx="16" cy="16" r="2" fill={color} />
    </svg>
  );
}

export default function HeroPortal({ onOpenReel }) {
  const [activeMode,    setActiveMode]    = useState('Design');
  const [loadCount,     setLoadCount]     = useState(6);
  const [tagActive,     setTagActive]     = useState(false);
  const [portraitPulse, setPortraitPulse] = useState(false);
  const [coinFlip,      setCoinFlip]      = useState(false);
  const [coinCount,     setCoinCount]     = useState(1);

  const handleReloadBar = () => {
    setLoadCount(1);
    let step = 1;
    const timer = setInterval(() => {
      step += 1;
      setLoadCount(step);
      if (step >= 9) {
        clearInterval(timer);
        setTimeout(() => setLoadCount(6), 700);
      }
    }, 85);
  };

  const handleCoinClick = () => {
    setCoinFlip((f) => !f);
    setCoinCount((c) => c + 1);
  };

  const handleModeClick = (mode) => {
    setActiveMode(mode);
    const el = document.querySelector(PILL_MODES[mode].target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollTo = (hash) => {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative mt-7 pb-8">
      {/* ── Bento Card ─────────────────────────────────────── */}
      <div className="relative bg-[#141720] border border-[#2962FF]/30 rounded-[34px] px-6 sm:px-10 pt-7 pb-20 overflow-visible shadow-[0_24px_60px_rgba(0,0,0,0.65)]">

        {/* Subtle radial ambient glows — clipped to card bounds */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[34px] overflow-hidden" style={{ zIndex: 0 }}>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 10% 50%, rgba(255,107,26,0.08) 0%, transparent 50%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 90% 50%, rgba(41,98,255,0.08) 0%, transparent 50%)' }} />
        </div>

        {/* Orange left capsule */}
        <button type="button" onClick={handleReloadBar} title="Boost energy"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-36 rounded-full bg-gradient-to-b from-[#FF8533] to-[#E65100] shadow-[0_0_22px_rgba(255,107,26,0.6)] cursor-pointer hover:scale-y-110 transition-transform duration-200 items-center justify-center"
        />
        {/* Cobalt right capsule */}
        <button type="button" onClick={handleCoinClick} title="Collect studio token"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-36 rounded-full bg-gradient-to-b from-[#448AFF] to-[#1D4ED8] shadow-[0_0_22px_rgba(41,98,255,0.6)] cursor-pointer hover:scale-y-110 transition-transform duration-200 items-center justify-center"
        />

        {/* ── 3-Column Grid ─────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-4 relative z-10">

          {/* LEFT: HUD crosshair + Star tag + Loading bar + dot-matrix + guide lines */}
          <div className="flex flex-col items-center md:items-start md:pl-5">

            {/* Upper HUD crosshair */}
            <div className="mb-1 opacity-70">
              <Crosshair size={24} color="rgba(255,107,26,0.4)" />
            </div>

            {/* Hanging tag */}
            <div className="flex items-center gap-3.5 -mt-1 md:-mt-10">
              <button type="button" onClick={() => setTagActive((s) => !s)}
                aria-label="Toggle studio ring"
                className="w-4 h-4 rounded-full border border-[#FF6B1A]/70 bg-[#0E1015] mt-6 cursor-pointer hover:scale-125 hover:border-[#FF8533] transition-transform duration-200"
              />
              <button type="button" onClick={() => setTagActive((s) => !s)}
                title="Click Studio Pass"
                className={`relative w-12 h-[72px] bg-[#101218] border rounded-xl flex items-center justify-center shadow-xl transition-all duration-500 cursor-pointer hover:scale-110 ${
                  tagActive
                    ? 'rotate-[384deg] border-[#FF8533] shadow-[0_0_22px_rgba(255,107,26,0.65)]'
                    : 'rotate-[24deg] border-[#FF6B1A]/45 hover:rotate-[12deg]'
                }`}
              >
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-9 border-[3.5px] border-[#F3ECDA] rounded-full pointer-events-none" />
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6B1A"
                  className={`transition-transform duration-300 ${tagActive ? 'scale-125' : ''}`}>
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                </svg>
              </button>
            </div>

            {/* LOADING bar */}
            <button type="button" onClick={handleReloadBar} title="Click to recharge"
              className="mt-5 group cursor-pointer text-center md:text-left hover:scale-105 transition-transform duration-200">
              <div className="w-36 h-4 border border-[#F3ECDA]/70 rounded-full p-0.5 flex gap-0.5 bg-black/40 group-hover:border-[#FF6B1A] transition-colors duration-200">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span key={i} className={`flex-1 rounded-[2px] transition-all duration-200 ${i < loadCount ? 'bg-[#FF6B1A]' : 'bg-transparent'}`} />
                ))}
              </div>
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#E2DFD0] mt-1.5 group-hover:text-[#FF8533] transition-colors duration-200">
                {loadCount >= 9 ? 'READY!' : 'LOADING...'}
              </div>
            </button>

            {/* Lower HUD: dot matrix + guide lines */}
            <div className="mt-4 flex flex-col gap-2 opacity-60">
              <DotMatrix cols={5} rows={2} />
              <GuideLines />
            </div>
          </div>

          {/* CENTER: Portrait + script wordmark */}
          <div className="flex flex-col items-center">
            <div className="relative">
              {/* Portrait circle */}
              <button type="button"
                onClick={() => { setPortraitPulse(true); setTimeout(() => setPortraitPulse(false), 500); }}
                title="Hi, I'm Spikey!"
                className={`relative w-48 h-48 sm:w-52 sm:h-52 -mt-2 rounded-full border-4 border-[#0E1015] flex items-end justify-center overflow-hidden cursor-pointer transition-transform duration-300 ${
                  portraitPulse ? 'scale-105 rotate-2' : 'hover:scale-[1.03]'
                }`}
                style={{
                  background: 'radial-gradient(circle at 50% 50%, #1e2340 0%, rgba(41,98,255,0.12) 100%)',
                  boxShadow: '0 0 0 3px rgba(255,107,26,0.5), 0 0 32px rgba(255,107,26,0.25), 0 18px 38px rgba(0,0,0,0.65)',
                }}
              >
                {/* Orange comic burst — absolutely outside overflow via clip escape */}
                <svg className="absolute -top-1 -right-8 w-12 h-12 pointer-events-none" style={{ zIndex: 20, overflow: 'visible' }} viewBox="0 0 50 50" fill="none">
                  <line x1="6"  y1="14" x2="22" y2="4"  stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="12" y1="24" x2="36" y2="18" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="14" y1="34" x2="32" y2="38" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                </svg>

                <img src={PORTRAIT_SRC} alt="Spikey Siva"
                  className="w-full h-full object-cover object-top select-none" draggable={false} />
              </button>

              {/* Script wordmark — overlaps across lower portrait edge */}
              <div
                aria-label="Spikey wordmark"
                className="absolute left-1/2 pointer-events-none select-none"
                style={{
                  bottom: '-1.6rem',
                  transform: 'translateX(-50%) rotate(-6deg)',
                  zIndex: 30,
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400 }}
                  className="text-6xl sm:text-7xl text-[#FF6B1A] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
                >
                  Spikey
                </span>
                <sup
                  style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400 }}
                  className="text-2xl text-[#FF8533] -ml-1 align-super"
                >
                  ®
                </sup>
              </div>
            </div>
          </div>

          {/* RIGHT: HUD four-dots + crosshair + Coin badge */}
          <div className="flex flex-col items-center md:items-end md:pr-5">

            {/* Upper HUD: four dots + crosshair */}
            <div className="mb-2 flex items-center gap-2 opacity-70">
              <FourDots />
              <Crosshair size={24} color="rgba(41,98,255,0.5)" />
            </div>

            {/* Gold coin badge */}
            <button type="button" onClick={handleCoinClick} title="Click to flip coin"
              className="group relative mt-1 cursor-pointer hover:scale-110 transition-transform duration-300"
              style={{ perspective: '400px' }}
            >
              <div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFE066] via-[#FFB703] to-[#FB8500] p-1 shadow-[0_0_28px_rgba(255,183,3,0.6)] flex items-center justify-center border-2 border-[#FFF3B0]"
                style={{ transition: 'transform 0.5s', transform: coinFlip ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                <div className="w-full h-full rounded-full border-2 border-[#D97706] flex items-center justify-center font-mono text-xl font-bold text-[#78350F]">
                  {coinFlip ? '₹' : 'C'}
                </div>
              </div>
              <span className="block font-mono text-[10px] tracking-widest text-[#FFB703] text-center mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                ×{coinCount}
              </span>
            </button>
          </div>
        </div>

        {/* ── Services + Expertise + CTA ─────────────────────── */}
        <div className="mt-16 sm:mt-20 text-center relative z-10">

          {/* 12 services */}
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-2">
            {SERVICES.map((svc, i) => (
              <React.Fragment key={svc}>
                <button type="button"
                  onClick={() => scrollTo('#services')}
                  className="font-mono text-[10px] sm:text-[11px] tracking-wide text-[#8A95A8] hover:text-[#FF8533] cursor-pointer transition-colors duration-200"
                >
                  {svc}
                </button>
                {i < SERVICES.length - 1 && (
                  <span className="text-[#2962FF]/40 text-[10px] select-none">•</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Orange down-arrow */}
          <div className="mt-3 flex justify-center" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 3v9M9 12l-3.5-3.5M9 12l3.5-3.5" stroke="#FF6B1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* EXPERTISE line */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF6B1A]/70 uppercase select-none">
              Expertise
            </span>
            <span className="text-[#2962FF]/30 text-[10px] select-none">—</span>
            {[
              'Brand Identity',
              'Motion & 2D Animation',
              'Video Editing & Storytelling',
              'Visual & Print Design',
            ].map((item, i, arr) => (
              <React.Fragment key={item}>
                <button
                  type="button"
                  onClick={() => scrollTo('#services')}
                  className="font-mono text-[10px] sm:text-[11px] tracking-wide text-[#B4B88E] hover:text-[#FF8533] cursor-pointer transition-colors duration-200"
                >
                  {item}
                </button>
                {i < arr.length - 1 && (
                  <span className="text-[#FF6B1A]/40 text-[10px] select-none">•</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* CTA */}
          <button type="button" onClick={onOpenReel}
            className="mx-auto mt-3 font-mono text-xs sm:text-sm tracking-[0.32em] text-[#EAE7D8] hover:text-[#FF8533] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            CREATIVE PORTFOLIO <span className="text-[#FF6B1A] tracking-normal text-sm">↗</span>
          </button>
        </div>

        {/* ── Bottom Mode Pill ───────────────────────────────── */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 bg-[#101218] border border-[#FF6B1A]/80 rounded-full p-1.5 flex items-center gap-1 shadow-[0_12px_28px_rgba(0,0,0,0.6)]">
          {Object.keys(PILL_MODES).map((mode, idx, arr) => {
            const isSelected = activeMode === mode;
            return (
              <React.Fragment key={mode}>
                <button type="button" onClick={() => handleModeClick(mode)}
                  className={`px-4 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-normal tracking-wide transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF6B1A] text-[#0E1015] shadow-[0_0_16px_rgba(255,107,26,0.5)]'
                      : 'text-[#F3ECDA] hover:text-[#FF8533] hover:bg-white/5'
                  }`}
                >
                  {mode}
                </button>
                {idx < arr.length - 1 && <span className="text-white/20 text-xs select-none">|</span>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
