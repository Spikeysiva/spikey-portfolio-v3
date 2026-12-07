import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';

const PILL_MODES = {
  Design: {},
  Edit:   {},
  Create: {},
  Brand:  {},
};

const SERVICES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

/* ── HUD micro-components ─────────────────────────────── */
function Crosshair({ size = 24, color = 'rgba(41,98,255,0.4)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4"  stroke={color} strokeWidth="1" />
      <circle cx="12" cy="12" r="9"  stroke={color} strokeWidth="0.6" strokeDasharray="2 2.5" />
      <line x1="12" y1="0"  x2="12" y2="6"  stroke={color} strokeWidth="0.9" />
      <line x1="12" y1="18" x2="12" y2="24" stroke={color} strokeWidth="0.9" />
      <line x1="0"  y1="12" x2="6"  y2="12" stroke={color} strokeWidth="0.9" />
      <line x1="18" y1="12" x2="24" y2="12" stroke={color} strokeWidth="0.9" />
    </svg>
  );
}

function DotMatrix({ cols = 5, rows = 2, color = 'rgba(41,98,255,0.28)' }) {
  return (
    <svg width={cols * 7} height={rows * 7} viewBox={`0 0 ${cols * 7} ${rows * 7}`} aria-hidden="true">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={c * 7 + 3.5} cy={r * 7 + 3.5} r="1.1" fill={color} />
        ))
      )}
    </svg>
  );
}

function FourDots({ color = 'rgba(255,107,26,0.45)' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="3.5"  cy="3.5"  r="1.8" fill={color} />
      <circle cx="14.5" cy="3.5"  r="1.8" fill={color} />
      <circle cx="3.5"  cy="14.5" r="1.8" fill={color} />
      <circle cx="14.5" cy="14.5" r="1.8" fill={color} />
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

  return (
    <section id="home" className="relative mt-0 pb-8">

      {/* ═══════════════════════════════════════════════════════
          OUTER DEPTH FRAME
          Orange top corners + cobalt side rails form the layered
          background shell visible behind the dark inner card.
      ═══════════════════════════════════════════════════════ */}
      <div
        className="relative w-full rounded-[40px] p-[10px] sm:p-[12px]"
        style={{
          background: 'linear-gradient(180deg, #E8530A 0%, #CC4A08 100%)',
          boxShadow: '0 20px 60px rgba(255,107,26,0.25), 0 4px 0 rgba(255,107,26,0.5)',
        }}
      >
        {/* Cobalt side accents on the depth frame */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-[20%] bottom-[20%] w-[10px] sm:w-[12px] rounded-r-full"
          style={{ background: 'linear-gradient(180deg, #448AFF 0%, #1D4ED8 100%)', boxShadow: '4px 0 18px rgba(41,98,255,0.5)' }}
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-[20%] bottom-[20%] w-[10px] sm:w-[12px] rounded-l-full"
          style={{ background: 'linear-gradient(180deg, #448AFF 0%, #1D4ED8 100%)', boxShadow: '-4px 0 18px rgba(41,98,255,0.5)' }}
        />

        {/* ═══════════════════════════════════════════════════
            INNER DARK BENTO CARD
        ═══════════════════════════════════════════════════ */}
        <div
          className="relative rounded-[30px] px-6 sm:px-10 pt-6 pb-20 overflow-visible"
          style={{
            background: 'linear-gradient(145deg, #1a1f2e 0%, #141720 40%, #0f1218 100%)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 32px rgba(0,0,0,0.5)',
          }}
        >
          {/* Ambient glows clipped inside card */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[30px] overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 8% 50%, rgba(255,107,26,0.1) 0%, transparent 45%)' }} />
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 92% 50%, rgba(41,98,255,0.1) 0%, transparent 45%)' }} />
          </div>

          {/* Orange left capsule */}
          <button
            type="button" onClick={handleReloadBar} title="Boost energy"
            className="hidden sm:flex absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-32 rounded-full cursor-pointer hover:scale-y-110 transition-transform duration-200 items-center justify-center"
            style={{ background: 'linear-gradient(180deg,#FF8533 0%,#E65100 100%)', boxShadow: '0 0 20px rgba(255,107,26,0.65), inset 0 1px 0 rgba(255,255,255,0.2)' }}
          />
          {/* Cobalt right capsule */}
          <button
            type="button" onClick={handleCoinClick} title="Collect studio token"
            className="hidden sm:flex absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-32 rounded-full cursor-pointer hover:scale-y-110 transition-transform duration-200 items-center justify-center"
            style={{ background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)', boxShadow: '0 0 20px rgba(41,98,255,0.65), inset 0 1px 0 rgba(255,255,255,0.15)' }}
          />

          {/* ── 3-Column Grid ─────────────────────────────── */}
          <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-4 relative z-10">

            {/* LEFT: HUD + Star tag + Loading bar */}
            <div className="flex flex-col items-center md:items-start md:pl-4">
              {/* HUD crosshair */}
              <div className="mb-1 opacity-75">
                <Crosshair size={22} color="rgba(255,107,26,0.45)" />
              </div>

              {/* Hanging tag */}
              <div className="flex items-center gap-3 -mt-1 md:-mt-10">
                <button
                  type="button" onClick={() => setTagActive((s) => !s)}
                  aria-label="Toggle studio ring"
                  className="w-3.5 h-3.5 rounded-full border border-[#FF6B1A]/70 bg-[#0E1015] mt-6 cursor-pointer hover:scale-125 hover:border-[#FF8533] transition-transform duration-200"
                />
                <button
                  type="button" onClick={() => setTagActive((s) => !s)}
                  title="Click Studio Pass"
                  className={`relative w-11 h-[68px] bg-[#0d1017] border rounded-xl flex items-center justify-center shadow-xl transition-all duration-500 cursor-pointer hover:scale-110 ${
                    tagActive
                      ? 'rotate-[384deg] border-[#FF8533] shadow-[0_0_20px_rgba(255,107,26,0.7)]'
                      : 'rotate-[26deg] border-[#FF6B1A]/40 hover:rotate-[14deg]'
                  }`}
                >
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 w-3.5 h-8 border-[3px] border-[#F3ECDA]/80 rounded-full pointer-events-none" />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF6B1A"
                    className={`transition-transform duration-300 ${tagActive ? 'scale-125' : ''}`}>
                    <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                  </svg>
                </button>
              </div>

              {/* LOADING bar */}
              <button
                type="button" onClick={handleReloadBar} title="Click to recharge"
                className="mt-4 group cursor-pointer text-left hover:scale-105 transition-transform duration-200"
              >
                <div className="w-32 h-3.5 border border-[#F3ECDA]/60 rounded-full p-0.5 flex gap-[2px] bg-black/40 group-hover:border-[#FF6B1A] transition-colors duration-200">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span key={i} className={`flex-1 rounded-[2px] transition-all duration-200 ${i < loadCount ? 'bg-[#FF6B1A]' : 'bg-transparent'}`} />
                  ))}
                </div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#B4B88E] mt-1 group-hover:text-[#FF8533] transition-colors duration-200">
                  {loadCount >= 9 ? 'READY!' : 'LOADING...'}
                </div>
              </button>

              {/* Lower HUD */}
              <div className="mt-5 flex flex-col gap-1.5 opacity-50">
                <DotMatrix />
                <svg width="44" height="16" viewBox="0 0 44 16" fill="none" aria-hidden="true">
                  <line x1="0" y1="3"  x2="40" y2="3"  stroke="rgba(41,98,255,0.25)" strokeWidth="0.7" />
                  <line x1="0" y1="8"  x2="32" y2="8"  stroke="rgba(41,98,255,0.25)" strokeWidth="0.7" />
                  <line x1="0" y1="13" x2="24" y2="13" stroke="rgba(41,98,255,0.25)" strokeWidth="0.7" />
                </svg>
              </div>
            </div>

            {/* CENTER: Portrait + Script wordmark */}
            <div className="flex flex-col items-center">
              <div className="relative">
                {/* Portrait circle */}
                <button
                  type="button"
                  onClick={() => { setPortraitPulse(true); setTimeout(() => setPortraitPulse(false), 500); }}
                  title="Hi, I'm Spikey!"
                  className={`relative w-60 h-60 sm:w-64 sm:h-64 -mt-2 rounded-full border-[5px] border-[#0E1015] flex items-end justify-center overflow-hidden cursor-pointer transition-transform duration-300 ${
                    portraitPulse ? 'scale-105 rotate-2' : 'hover:scale-[1.03]'
                  }`}
                  style={{
                    background: 'radial-gradient(circle at 50% 45%, #1e2444 0%, rgba(41,98,255,0.15) 70%, #0f1218 100%)',
                    boxShadow: '0 0 0 3px rgba(255,107,26,0.55), 0 0 36px rgba(255,107,26,0.28), 0 20px 48px rgba(0,0,0,0.7)',
                  }}
                >
                  {/* Orange comic burst lines — overflow-visible escape */}
                  <svg
                    className="absolute -top-1 -right-9 w-14 h-14 pointer-events-none"
                    style={{ overflow: 'visible', zIndex: 20 }}
                    viewBox="0 0 50 50" fill="none"
                  >
                    <line x1="6"  y1="14" x2="22" y2="4"  stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="12" y1="24" x2="38" y2="17" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="14" y1="35" x2="34" y2="40" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>

                  <img
                    src={PORTRAIT_SRC}
                    alt="Spikey Siva"
                    className="w-full h-full object-cover object-top select-none"
                    draggable={false}
                  />
                </button>

                {/* Orange brush-script wordmark overlapping lower portrait edge */}
                <div
                  aria-label="Spikey® wordmark"
                  className="absolute left-1/2 pointer-events-none select-none"
                  style={{
                    bottom: '-1.4rem',
                    transform: 'translateX(-50%) rotate(-5deg)',
                    zIndex: 30,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span
                    style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400 }}
                    className="text-[3.8rem] sm:text-[4.4rem] leading-none text-[#FF6B1A] drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
                  >
                    Spikey
                  </span>
                  <sup
                    style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400 }}
                    className="text-[1.5rem] text-[#FF8533] -ml-1 align-super drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                  >
                    ®
                  </sup>
                </div>
              </div>
            </div>

            {/* RIGHT: HUD + Coin badge */}
            <div className="flex flex-col items-center md:items-end md:pr-4">
              {/* HUD accents */}
              <div className="mb-2 flex items-center gap-2 opacity-75">
                <FourDots />
                <Crosshair size={22} color="rgba(41,98,255,0.5)" />
              </div>

              {/* Gold coin badge */}
              <button
                type="button" onClick={handleCoinClick} title="Click to flip coin"
                className="group relative mt-1 cursor-pointer hover:scale-110 transition-transform duration-300"
                style={{ perspective: '400px' }}
              >
                <div
                  className="w-16 h-16 rounded-full p-1 flex items-center justify-center border-2 border-[#FFF3B0]"
                  style={{
                    background: 'conic-gradient(from 180deg, #FFE066, #FFB703, #FB8500, #FFE066)',
                    boxShadow: '0 0 28px rgba(255,183,3,0.65), inset 0 1px 0 rgba(255,255,255,0.3)',
                    transition: 'transform 0.5s',
                    transform: coinFlip ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  <div className="w-full h-full rounded-full border-2 border-[#D97706] flex items-center justify-center font-mono text-xl font-bold text-[#78350F] bg-[#FFB703]/20">
                    {coinFlip ? '₹' : 'C'}
                  </div>
                </div>
                <span className="block font-mono text-[10px] tracking-widest text-[#FFB703] text-center mt-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                  ×{coinCount}
                </span>
              </button>
            </div>
          </div>

          {/* ── Services + CTA ──────────────────────────────── */}
          <div className="mt-16 sm:mt-20 text-center relative z-10">
            {/* 12 services */}
            <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-4">
              {SERVICES.map((svc, i) => (
                <React.Fragment key={svc}>
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-wide text-[#8A95A8]">
                    {svc}
                  </span>
                  {i < SERVICES.length - 1 && (
                    <span className="text-[#2962FF]/45 text-[10px] select-none">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* CREATIVE PORTFOLIO CTA */}
            <button
              type="button" onClick={onOpenReel}
              className="mx-auto mt-3 font-mono text-xs sm:text-sm tracking-[0.3em] text-[#EAE7D8] hover:text-[#FF8533] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              CREATIVE PORTFOLIO <span className="text-[#FF6B1A] tracking-normal">↗</span>
            </button>
          </div>

          {/* ── Bottom Mode Pill ────────────────────────────── */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 rounded-full p-1.5 flex items-center gap-1 shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            style={{ background: '#0d1017', border: '1.5px solid rgba(255,107,26,0.75)' }}
          >
            {Object.keys(PILL_MODES).map((mode, idx, arr) => {
              const isSelected = activeMode === mode;
              return (
                <React.Fragment key={mode}>
                  <button
                    type="button"
                    onClick={() => setActiveMode(mode)}
                    className={`px-4 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF6B1A] text-[#0E1015] shadow-[0_0_18px_rgba(255,107,26,0.55)]'
                        : 'text-[#F3ECDA] hover:text-[#FF8533] hover:bg-white/5'
                    }`}
                  >
                    {mode}
                  </button>
                  {idx < arr.length - 1 && (
                    <span className="text-white/20 text-xs select-none">|</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
        {/* end inner dark card */}
      </div>
      {/* end outer depth frame */}

    </section>
  );
}
