import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';

const PILL_MODES = { Design: {}, Edit: {}, Create: {}, Brand: {} };

const SERVICES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

/* ── Dot matrix ──────────────────────────────────────── */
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

  /* Shared dark-panel style: recessed sub-panel inside main card */
  const subPanelStyle = {
    background: 'linear-gradient(145deg, #0f1320 0%, #111827 100%)',
    border: '1px solid rgba(41,98,255,0.18)',
    borderRadius: 20,
    boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)',
  };

  return (
    <section id="home" className="relative pb-8" style={{ marginTop: 0 }}>

      {/* ═══════════════════════════════════════════════════
          OUTER DEPTH FRAME
          Orange top (continuous from navbar) + cobalt side rails.
          Flat-top so it merges flush with the navbar bottom.
      ═══════════════════════════════════════════════════ */}
      <div
        className="relative w-full"
        style={{
          background: 'linear-gradient(180deg, #E8530A 0%, #B83E00 100%)',
          borderRadius: '0 0 36px 36px',
          padding: '0 10px 10px 10px',
          boxShadow: '0 20px 60px rgba(255,107,26,0.22)',
        }}
      >
        {/* Cobalt left rail */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', left: 0, top: '5%', bottom: '5%', width: 12,
            background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
            borderRadius: '0 8px 8px 0',
            boxShadow: '4px 0 20px rgba(41,98,255,0.55)',
          }}
        />
        {/* Cobalt right rail */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', right: 0, top: '5%', bottom: '5%', width: 12,
            background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
            borderRadius: '8px 0 0 8px',
            boxShadow: '-4px 0 20px rgba(41,98,255,0.55)',
          }}
        />

        {/* ═══════════════════════════════════════════════
            INNER DARK BENTO CARD
            Rounded rect sitting inside the orange frame.
        ═══════════════════════════════════════════════ */}
        <div
          className="relative overflow-visible"
          style={{
            background: 'linear-gradient(145deg, #191e2d 0%, #141720 50%, #0f1218 100%)',
            borderRadius: 28,
            padding: '20px 20px 72px 20px',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 8px 40px rgba(0,0,0,0.6)',
          }}
        >
          {/* Ambient glows (clipped) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute', inset: 0, borderRadius: 28,
              overflow: 'hidden', pointerEvents: 'none', zIndex: 0,
            }}
          >
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 10% 50%, rgba(255,107,26,0.09) 0%, transparent 45%)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 90% 50%, rgba(41,98,255,0.09) 0%, transparent 45%)' }} />
          </div>

          {/* Orange left capsule (inside card, against left edge) */}
          <button
            type="button" onClick={handleReloadBar} title="Boost energy"
            style={{
              position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
              width: 13, height: 120, borderRadius: 999,
              background: 'linear-gradient(180deg,#FF8533 0%,#E65100 100%)',
              boxShadow: '0 0 18px rgba(255,107,26,0.65), inset 0 1px 0 rgba(255,255,255,0.2)',
              border: 'none', cursor: 'pointer', zIndex: 10,
            }}
            className="hidden sm:block hover:scale-y-110 transition-transform duration-200"
          />
          {/* Cobalt right capsule */}
          <button
            type="button" onClick={handleCoinClick} title="Collect token"
            style={{
              position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
              width: 13, height: 120, borderRadius: 999,
              background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
              boxShadow: '0 0 18px rgba(41,98,255,0.65), inset 0 1px 0 rgba(255,255,255,0.15)',
              border: 'none', cursor: 'pointer', zIndex: 10,
            }}
            className="hidden sm:block hover:scale-y-110 transition-transform duration-200"
          />

          {/* ── 3-Column layout ─────────────────────────── */}
          <div
            className="relative z-10"
            style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 16, alignItems: 'start' }}
          >

            {/* ── LEFT RECESSED SUB-PANEL ─────────────── */}
            <div style={{ ...subPanelStyle, padding: '20px 16px 16px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', minHeight: 260 }}>

              {/* Hanging star tag — pokes above the sub-panel */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: -40, marginLeft: 8 }}>
                {/* Hook circle */}
                <div style={{ width: 14, height: 14, borderRadius: '50%', border: '1.5px solid rgba(255,107,26,0.6)', background: '#0E1015', marginTop: 20, flexShrink: 0 }} />
                <button
                  type="button"
                  onClick={() => setTagActive((s) => !s)}
                  title="Click Studio Pass"
                  style={{
                    position: 'relative', width: 44, height: 68,
                    background: '#0d1017',
                    border: `1.5px solid ${tagActive ? '#FF8533' : 'rgba(255,107,26,0.35)'}`,
                    borderRadius: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transform: tagActive ? 'rotate(384deg)' : 'rotate(26deg)',
                    transition: 'all 0.5s',
                    cursor: 'pointer',
                    boxShadow: tagActive ? '0 0 20px rgba(255,107,26,0.7)' : 'none',
                    flexShrink: 0,
                  }}
                >
                  {/* Clip/ring at top */}
                  <span style={{
                    position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)',
                    width: 13, height: 30,
                    border: '3px solid rgba(243,236,218,0.8)', borderRadius: '50%',
                    pointerEvents: 'none',
                  }} />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF6B1A"
                    style={{ transform: tagActive ? 'scale(1.2)' : 'scale(1)', transition: 'transform 0.3s' }}>
                    <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                  </svg>
                </button>
              </div>

              {/* LOADING bar */}
              <button
                type="button"
                onClick={handleReloadBar}
                title="Click to recharge"
                style={{ marginTop: 20, cursor: 'pointer', textAlign: 'left' }}
                className="group hover:scale-105 transition-transform duration-200"
              >
                <div style={{
                  width: 128, height: 14, border: '1px solid rgba(243,236,218,0.55)',
                  borderRadius: 999, padding: 2, display: 'flex', gap: 2,
                  background: 'rgba(0,0,0,0.4)',
                }} className="group-hover:border-[#FF6B1A] transition-colors">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span key={i} style={{
                      flex: 1, borderRadius: 2,
                      background: i < loadCount ? '#FF6B1A' : 'transparent',
                      transition: 'background 0.2s',
                    }} />
                  ))}
                </div>
                <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.18em', color: '#B4B88E', marginTop: 5 }}
                  className="group-hover:text-[#FF8533] transition-colors">
                  {loadCount >= 9 ? 'READY!' : 'LOADING...'}
                </div>
              </button>

              {/* Dot matrix + guide lines */}
              <div style={{ marginTop: 'auto', paddingTop: 16, opacity: 0.5 }}>
                <DotMatrix cols={5} rows={2} />
                <svg width="44" height="14" viewBox="0 0 44 14" fill="none" style={{ marginTop: 6 }} aria-hidden="true">
                  <line x1="0" y1="2"  x2="40" y2="2"  stroke="rgba(41,98,255,0.3)" strokeWidth="0.8" />
                  <line x1="0" y1="7"  x2="30" y2="7"  stroke="rgba(41,98,255,0.3)" strokeWidth="0.8" />
                  <line x1="0" y1="12" x2="22" y2="12" stroke="rgba(41,98,255,0.3)" strokeWidth="0.8" />
                </svg>
              </div>
            </div>

            {/* ── CENTER: Portrait (floats, no sub-panel) ─ */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
              <div style={{ position: 'relative' }}>

                {/* Portrait circle */}
                <button
                  type="button"
                  onClick={() => { setPortraitPulse(true); setTimeout(() => setPortraitPulse(false), 500); }}
                  title="Hi, I'm Spikey!"
                  style={{
                    position: 'relative',
                    width: 240, height: 240,
                    borderRadius: '50%',
                    border: '5px solid #0E1015',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                    background: 'radial-gradient(circle at 50% 45%, #1e2444 0%, rgba(41,98,255,0.15) 60%, #0f1218 100%)',
                    boxShadow: '0 0 0 3px rgba(255,107,26,0.6), 0 0 36px rgba(255,107,26,0.3), 0 20px 48px rgba(0,0,0,0.75)',
                    transform: portraitPulse ? 'scale(1.05) rotate(2deg)' : 'scale(1)',
                    transition: 'transform 0.3s',
                    flexShrink: 0,
                  }}
                >
                  {/* Orange comic burst — overflow-visible escape */}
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

                {/* Alex Brush script wordmark overlapping lower portrait edge */}
                <div
                  aria-label="Spikey® wordmark"
                  style={{
                    position: 'absolute',
                    bottom: '-1.2rem',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-5deg)',
                    zIndex: 30,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  <span style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400, fontSize: '3.6rem', color: '#FF6B1A', lineHeight: 1, filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.9))' }}>
                    Spikey
                  </span>
                  <sup style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400, fontSize: '1.4rem', color: '#FF8533', marginLeft: -4, verticalAlign: 'super', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.8))' }}>
                    ®
                  </sup>
                </div>
              </div>
            </div>

            {/* ── RIGHT RECESSED SUB-PANEL ─────────────── */}
            <div style={{ ...subPanelStyle, padding: '20px 16px 16px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', minHeight: 260 }}>

              {/* Dot matrix + crosshair accent top-right */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.65, marginBottom: 8 }}>
                <DotMatrix cols={3} rows={2} color="rgba(255,107,26,0.35)" />
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="10" cy="10" r="3.5" stroke="rgba(41,98,255,0.5)" strokeWidth="1" />
                  <circle cx="10" cy="10" r="8"   stroke="rgba(41,98,255,0.3)" strokeWidth="0.6" strokeDasharray="2 2" />
                  <line x1="10" y1="0"  x2="10" y2="5"  stroke="rgba(41,98,255,0.4)" strokeWidth="0.9" />
                  <line x1="10" y1="15" x2="10" y2="20" stroke="rgba(41,98,255,0.4)" strokeWidth="0.9" />
                  <line x1="0"  y1="10" x2="5"  y2="10" stroke="rgba(41,98,255,0.4)" strokeWidth="0.9" />
                  <line x1="15" y1="10" x2="20" y2="10" stroke="rgba(41,98,255,0.4)" strokeWidth="0.9" />
                </svg>
              </div>

              {/* Gold coin badge */}
              <button
                type="button"
                onClick={handleCoinClick}
                title="Click to flip coin"
                style={{ perspective: 400, cursor: 'pointer' }}
                className="group hover:scale-110 transition-transform duration-300"
              >
                <div style={{
                  width: 68, height: 68, borderRadius: '50%',
                  background: 'conic-gradient(from 180deg, #FFE066, #FFB703, #FB8500, #FFE066)',
                  padding: 4, border: '2px solid #FFF3B0',
                  boxShadow: '0 0 28px rgba(255,183,3,0.65), inset 0 1px 0 rgba(255,255,255,0.3)',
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
                <span style={{ display: 'block', fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.15em', color: '#FFB703', textAlign: 'center', marginTop: 6, opacity: 0.8 }}
                  className="group-hover:opacity-100 transition-opacity">
                  ×{coinCount}
                </span>
              </button>

              {/* Lower dot matrix */}
              <div style={{ marginTop: 'auto', paddingTop: 16, opacity: 0.4 }}>
                <DotMatrix cols={4} rows={3} color="rgba(41,98,255,0.3)" />
              </div>
            </div>
          </div>

          {/* ── Services + CTA ──────────────────────────── */}
          <div className="relative z-10 text-center" style={{ marginTop: 72 }}>
            {/* 12 services */}
            <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 px-4">
              {SERVICES.map((svc, i) => (
                <React.Fragment key={svc}>
                  <span className="font-mono text-[10px] sm:text-[11px] tracking-wide text-[#8A95A8]">
                    {svc}
                  </span>
                  {i < SERVICES.length - 1 && (
                    <span className="text-[#2962FF]/40 text-[10px] select-none">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* CREATIVE PORTFOLIO */}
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
              background: '#0d1017',
              border: '1.5px solid rgba(255,107,26,0.75)',
              padding: '6px 6px',
              boxShadow: '0 12px 32px rgba(0,0,0,0.65)',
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

        </div>
        {/* end inner dark card */}
      </div>
      {/* end outer depth frame */}

    </section>
  );
}
