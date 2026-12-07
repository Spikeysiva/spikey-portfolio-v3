import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';

const PILL_MODES = { Design: {}, Edit: {}, Create: {}, Brand: {} };

const SERVICES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

function DotMatrix({ cols = 4, rows = 3, color = 'rgba(41,98,255,0.22)' }) {
  return (
    <svg width={cols * 8} height={rows * 8} viewBox={`0 0 ${cols * 8} ${rows * 8}`} aria-hidden="true">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={c * 8 + 4} cy={r * 8 + 4} r="1.1" fill={color} />
        ))
      )}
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
      if (step >= 9) { clearInterval(timer); setTimeout(() => setLoadCount(6), 700); }
    }, 85);
  };

  const handleCoinClick = () => {
    setCoinFlip((f) => !f);
    setCoinCount((c) => c + 1);
  };

  return (
    <section id="home" className="relative pb-8" style={{ marginTop: 0 }}>

      {/* ═══════════════════════════════════════════════════
          SCULPTED OUTER DEPTH FRAME
          Flat-top (flush with navbar), rounded bottom corners.
          Orange left glow, cobalt right glow peek through.
      ═══════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'relative',
          borderRadius: '0 0 36px 36px',
          padding: '10px 10px 12px',
          background: 'linear-gradient(170deg, #E8530A 0%, #B83E00 55%, #0a1a3a 100%)',
          boxShadow:
            '-6px 8px 32px rgba(255,107,26,0.45), 6px 8px 32px rgba(41,98,255,0.35), 0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* Orange left vertical accent (peeks out from under card) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', left: 0, top: '8%', bottom: '8%', width: 11,
            background: 'linear-gradient(180deg, #FF8533 0%, #E65100 100%)',
            borderRadius: '0 8px 8px 0',
            boxShadow: '5px 0 22px rgba(255,107,26,0.7)',
          }}
        />
        {/* Cobalt right vertical accent */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', right: 0, top: '8%', bottom: '8%', width: 11,
            background: 'linear-gradient(180deg, #448AFF 0%, #1D4ED8 100%)',
            borderRadius: '8px 0 0 8px',
            boxShadow: '-5px 0 22px rgba(41,98,255,0.7)',
          }}
        />

        {/* ═══════════════════════════════════════════════
            GLASS INNER CARD (semi-transparent, backdrop-blur)
            No sub-panel boxes — elements sit directly on this surface.
        ═══════════════════════════════════════════════ */}
        <div
          className="backdrop-blur-md relative overflow-visible"
          style={{
            background: 'rgba(14,17,26,0.82)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 26,
            padding: '22px 24px 72px',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 40px rgba(0,0,0,0.55)',
          }}
        >
          {/* Inner radial tints — orange left, cobalt right */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 5% 50%, rgba(255,107,26,0.12) 0%, transparent 42%)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 95% 50%, rgba(41,98,255,0.12) 0%, transparent 42%)' }} />
          </div>

          {/* Orange capsule inside card */}
          <button
            type="button" onClick={handleReloadBar} title="Boost energy"
            className="hidden sm:block absolute hover:scale-y-110 transition-transform duration-200 cursor-pointer"
            style={{
              left: 10, top: '50%', transform: 'translateY(-50%)',
              width: 13, height: 110, borderRadius: 999,
              background: 'linear-gradient(180deg,#FF8533 0%,#E65100 100%)',
              boxShadow: '0 0 18px rgba(255,107,26,0.65), inset 0 1px 0 rgba(255,255,255,0.2)',
              border: 'none', zIndex: 10,
            }}
          />
          {/* Cobalt capsule inside card */}
          <button
            type="button" onClick={handleCoinClick} title="Collect token"
            className="hidden sm:block absolute hover:scale-y-110 transition-transform duration-200 cursor-pointer"
            style={{
              right: 10, top: '50%', transform: 'translateY(-50%)',
              width: 13, height: 110, borderRadius: 999,
              background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
              boxShadow: '0 0 18px rgba(41,98,255,0.65), inset 0 1px 0 rgba(255,255,255,0.15)',
              border: 'none', zIndex: 10,
            }}
          />

          {/* ── 3-Column Grid ─────────────────────────── */}
          <div
            className="relative z-10"
            style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 20, alignItems: 'start' }}
          >

            {/* ── LEFT: Star tag + Loading bar + dot matrix (NO box) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 12, paddingTop: 0 }}>

              {/* Hanging star tag — elevated above card top */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: -38 }}>
                {/* Hook circle */}
                <div style={{
                  width: 14, height: 14, borderRadius: '50%',
                  border: '1.5px solid rgba(255,107,26,0.6)',
                  background: 'rgba(14,17,26,0.9)',
                  marginTop: 24, flexShrink: 0,
                }} />
                {/* Tag card */}
                <button
                  type="button"
                  onClick={() => setTagActive((s) => !s)}
                  title="Click Studio Pass"
                  style={{
                    position: 'relative', width: 44, height: 68,
                    background: 'rgba(10,13,22,0.95)',
                    border: `1.5px solid ${tagActive ? '#FF8533' : 'rgba(255,107,26,0.35)'}`,
                    borderRadius: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transform: tagActive ? 'rotate(384deg)' : 'rotate(26deg)',
                    transition: 'all 0.5s',
                    cursor: 'pointer',
                    boxShadow: tagActive
                      ? '0 0 20px rgba(255,107,26,0.75)'
                      : '0 4px 12px rgba(0,0,0,0.5)',
                    flexShrink: 0,
                  }}
                >
                  <span style={{
                    position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)',
                    width: 13, height: 30,
                    border: '3px solid rgba(243,236,218,0.75)', borderRadius: '50%',
                    pointerEvents: 'none',
                  }} />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF6B1A"
                    style={{ transform: tagActive ? 'scale(1.2)' : 'scale(1)', transition: 'transform 0.3s' }}>
                    <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                  </svg>
                </button>
              </div>

              {/* LOADING bar — directly on card surface, no wrapping box */}
              <button
                type="button"
                onClick={handleReloadBar}
                title="Click to recharge"
                style={{ marginTop: 22, cursor: 'pointer', textAlign: 'left', background: 'none', border: 'none', padding: 0 }}
                className="group hover:scale-105 transition-transform duration-200"
              >
                <div style={{
                  width: 132, height: 14,
                  border: '1px solid rgba(243,236,218,0.5)',
                  borderRadius: 999, padding: 2,
                  display: 'flex', gap: 2,
                  background: 'rgba(0,0,0,0.3)',
                }} className="group-hover:border-[#FF6B1A] transition-colors">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span key={i} style={{
                      flex: 1, borderRadius: 2,
                      background: i < loadCount ? '#FF6B1A' : 'transparent',
                      transition: 'background 0.2s',
                    }} />
                  ))}
                </div>
                <div style={{
                  fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.2em',
                  color: '#8A95A8', marginTop: 5,
                }} className="group-hover:text-[#FF8533] transition-colors">
                  {loadCount >= 9 ? 'READY!' : 'LOADING...'}
                </div>
              </button>

              {/* Faint dot matrix + guide lines (decorative HUD) */}
              <div style={{ marginTop: 20, opacity: 0.35 }}>
                <DotMatrix cols={5} rows={2} color="rgba(41,98,255,0.3)" />
                <svg width="44" height="14" viewBox="0 0 44 14" fill="none" style={{ marginTop: 6 }} aria-hidden="true">
                  <line x1="0" y1="2"  x2="40" y2="2"  stroke="rgba(41,98,255,0.35)" strokeWidth="0.8" />
                  <line x1="0" y1="7"  x2="30" y2="7"  stroke="rgba(41,98,255,0.35)" strokeWidth="0.8" />
                  <line x1="0" y1="12" x2="22" y2="12" stroke="rgba(41,98,255,0.35)" strokeWidth="0.8" />
                </svg>
              </div>
            </div>

            {/* ── CENTER: Portrait (floats on card surface) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
              <div style={{ position: 'relative' }}>

                {/* Portrait circle */}
                <button
                  type="button"
                  onClick={() => { setPortraitPulse(true); setTimeout(() => setPortraitPulse(false), 500); }}
                  title="Hi, I'm Spikey!"
                  style={{
                    position: 'relative',
                    width: 244, height: 244,
                    borderRadius: '50%',
                    border: '5px solid rgba(14,17,26,0.95)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                    background: 'radial-gradient(circle at 50% 45%, #1e2444 0%, rgba(41,98,255,0.15) 60%, #0a0f1c 100%)',
                    boxShadow:
                      '0 0 0 3px rgba(255,107,26,0.6), 0 0 40px rgba(255,107,26,0.3), 0 20px 48px rgba(0,0,0,0.75)',
                    transform: portraitPulse ? 'scale(1.05) rotate(2deg)' : 'scale(1)',
                    transition: 'transform 0.3s',
                    flexShrink: 0,
                  }}
                >
                  {/* Orange comic burst lines */}
                  <svg
                    style={{ position: 'absolute', top: -4, right: -34, width: 52, height: 52, overflow: 'visible', zIndex: 20, pointerEvents: 'none' }}
                    viewBox="0 0 50 50" fill="none"
                  >
                    <line x1="6"  y1="14" x2="22" y2="4"  stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="12" y1="24" x2="38" y2="17" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="14" y1="35" x2="34" y2="40" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>

                  <img
                    src={PORTRAIT_SRC}
                    alt="Spikey Siva"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', userSelect: 'none' }}
                    draggable={false}
                  />
                </button>

                {/* Larger Alex Brush script wordmark — spans lower portrait edge */}
                <div
                  aria-label="Spikey® wordmark"
                  style={{
                    position: 'absolute',
                    bottom: '-1.6rem',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-5deg)',
                    zIndex: 30,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  <span style={{
                    fontFamily: "'Alex Brush', cursive",
                    fontWeight: 400,
                    fontSize: 'clamp(3.8rem, 7vw, 5.2rem)',
                    color: '#FF6B1A',
                    lineHeight: 1,
                    textShadow: '0 0 24px rgba(255,107,26,0.55), 0 4px 20px rgba(0,0,0,0.9)',
                  }}>
                    Spikey
                  </span>
                  <sup style={{
                    fontFamily: "'Alex Brush', cursive",
                    fontWeight: 400,
                    fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                    color: '#FF8533',
                    marginLeft: -6,
                    verticalAlign: 'super',
                    textShadow: '0 0 12px rgba(255,107,26,0.5), 0 2px 8px rgba(0,0,0,0.8)',
                  }}>
                    ®
                  </sup>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Coin badge + dot accents (NO box) ── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingRight: 12, paddingTop: 8 }}>

              {/* Faint HUD dot accent top-right */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.5, marginBottom: 10 }}>
                <DotMatrix cols={3} rows={2} color="rgba(255,107,26,0.35)" />
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="3"   stroke="rgba(41,98,255,0.5)" strokeWidth="0.9" />
                  <circle cx="9" cy="9" r="7"   stroke="rgba(41,98,255,0.3)" strokeWidth="0.6" strokeDasharray="2 2" />
                  <line x1="9" y1="0" x2="9" y2="4"  stroke="rgba(41,98,255,0.4)" strokeWidth="0.8" />
                  <line x1="9" y1="14" x2="9" y2="18" stroke="rgba(41,98,255,0.4)" strokeWidth="0.8" />
                  <line x1="0" y1="9" x2="4"  y2="9"  stroke="rgba(41,98,255,0.4)" strokeWidth="0.8" />
                  <line x1="14" y1="9" x2="18" y2="9" stroke="rgba(41,98,255,0.4)" strokeWidth="0.8" />
                </svg>
              </div>

              {/* Gold coin badge — directly on card, no wrapping box */}
              <button
                type="button"
                onClick={handleCoinClick}
                title="Click to flip coin"
                style={{ perspective: 400, cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
                className="group hover:scale-110 transition-transform duration-300"
              >
                <div style={{
                  width: 68, height: 68, borderRadius: '50%',
                  background: 'conic-gradient(from 180deg, #FFE066, #FFB703, #FB8500, #FFE066)',
                  padding: 4, border: '2px solid #FFF3B0',
                  boxShadow: '0 0 30px rgba(255,183,3,0.65), inset 0 1px 0 rgba(255,255,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'transform 0.5s',
                  transform: coinFlip ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}>
                  <div style={{
                    width: '100%', height: '100%', borderRadius: '50%',
                    border: '2px solid #D97706',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'monospace', fontSize: 20, fontWeight: 700, color: '#78350F',
                    background: 'rgba(255,183,3,0.15)',
                  }}>
                    {coinFlip ? '₹' : 'C'}
                  </div>
                </div>
                <span style={{
                  display: 'block', fontFamily: 'monospace', fontSize: 10,
                  letterSpacing: '0.15em', color: '#FFB703',
                  textAlign: 'center', marginTop: 6, opacity: 0.8,
                }} className="group-hover:opacity-100 transition-opacity">
                  ×{coinCount}
                </span>
              </button>

              {/* Lower dot matrix accent */}
              <div style={{ marginTop: 24, opacity: 0.3 }}>
                <DotMatrix cols={4} rows={3} color="rgba(41,98,255,0.35)" />
              </div>
            </div>
          </div>

          {/* ── Services + CTA ──────────────────────────── */}
          <div className="relative z-10 text-center" style={{ marginTop: 80 }}>
            <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-4">
              {SERVICES.map((svc, i) => (
                <React.Fragment key={svc}>
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-wide text-[#8A95A8]">
                    {svc}
                  </span>
                  {i < SERVICES.length - 1 && (
                    <span style={{ color: 'rgba(41,98,255,0.4)' }} className="text-[10px] select-none">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenReel}
              className="mx-auto mt-3 font-mono text-xs sm:text-sm tracking-[0.3em] text-[#EAE7D8] hover:text-[#FF8533] transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              CREATIVE PORTFOLIO <span className="text-[#FF6B1A] tracking-normal">↗</span>
            </button>
          </div>

          {/* ── Bottom Mode Pill ────────────────────────── */}
          <div
            className="absolute left-1/2 z-20 flex items-center gap-1 rounded-full"
            style={{
              bottom: -22, transform: 'translateX(-50%)',
              background: 'rgba(10,13,22,0.95)',
              border: '1.5px solid rgba(255,107,26,0.75)',
              padding: '6px 6px',
              boxShadow: '0 12px 32px rgba(0,0,0,0.65)',
              backdropFilter: 'blur(8px)',
            }}
          >
            {Object.keys(PILL_MODES).map((mode, idx, arr) => {
              const isSelected = activeMode === mode;
              return (
                <React.Fragment key={mode}>
                  <button
                    type="button"
                    onClick={() => setActiveMode(mode)}
                    className={`rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF6B1A] text-[#0E1015] shadow-[0_0_18px_rgba(255,107,26,0.55)]'
                        : 'text-[#F3ECDA] hover:text-[#FF8533] hover:bg-white/5'
                    }`}
                    style={{ padding: '6px 20px' }}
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

        </div>{/* end glass inner card */}
      </div>{/* end outer depth frame */}

    </section>
  );
}
