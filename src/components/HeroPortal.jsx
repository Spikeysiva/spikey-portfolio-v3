import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';

const PILL_MODES = { Design: {}, Edit: {}, Create: {}, Brand: {} };

const SERVICES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

/* ── 8-bit pixel font (inline SVG text substitute) ─── */
const PixelBar = ({ count = 6, total = 9 }) => (
  <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
    {Array.from({ length: total }).map((_, i) => (
      <span key={i} style={{
        display: 'block', width: 14, height: 14,
        borderRadius: 2,
        background: i < count
          ? 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 100%)'
          : 'rgba(255,107,26,0.12)',
        border: `1px solid ${i < count ? 'rgba(255,107,26,0.6)' : 'rgba(255,107,26,0.15)'}`,
        boxShadow: i < count ? '0 0 6px rgba(255,107,26,0.45)' : 'none',
        imageRendering: 'pixelated',
      }} />
    ))}
  </div>
);

/* ── 8-bit gold coin ─────────────────────────────────── */
const PixelCoin = ({ flipped, count, onClick }) => (
  <button
    type="button" onClick={onClick} title="Collect studio token"
    style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', padding: 0 }}
    className="group"
  >
    {/* Outer glow ring */}
    <div style={{
      width: 72, height: 72, borderRadius: '50%',
      background: 'conic-gradient(from 180deg, #FFE87A 0%, #FFB703 40%, #E88000 70%, #FFE87A 100%)',
      padding: 3,
      boxShadow: '0 0 32px rgba(255,183,3,0.65), 0 0 8px rgba(255,183,3,0.4)',
      border: '2px solid rgba(255,230,100,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'transform 0.5s',
      transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
    }}>
      {/* Pixel face */}
      <div style={{
        width: '100%', height: '100%', borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 36%, #FFD54F, #E65100)',
        border: '2px solid rgba(120,53,15,0.6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', fontWeight: 900, fontSize: 22,
        color: '#78350F',
        imageRendering: 'pixelated',
        letterSpacing: '-1px',
      }}>
        {flipped ? '₹' : 'C'}
      </div>
    </div>
    {/* Pixel counter below */}
    <div style={{
      marginTop: 6, fontFamily: 'monospace',
      fontSize: 11, letterSpacing: '0.15em',
      color: '#FFB703',
      textShadow: '0 0 8px rgba(255,183,3,0.5)',
    }} className="group-hover:opacity-100" >
      ×{count}
    </div>
  </button>
);

/* ── Halftone dot overlay (CSS trick) ───────────────── */
const HalftoneOverlay = () => (
  <div aria-hidden="true" style={{
    position: 'absolute', inset: 0, borderRadius: '50%',
    background: 'radial-gradient(circle, transparent 30%, rgba(10,11,20,0.35) 100%)',
    mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 2,
  }} />
);

/* ── Circuit trace line ─────────────────────────────── */
const CircuitTrace = ({ horizontal = true, length = 60, color = 'rgba(41,98,255,0.22)' }) => (
  <svg
    width={horizontal ? length : 2}
    height={horizontal ? 2 : length}
    style={{ display: 'block', opacity: 0.7 }}
    aria-hidden="true"
  >
    {horizontal
      ? <line x1="0" y1="1" x2={length} y2="1" stroke={color} strokeWidth="1" strokeDasharray="4 3" />
      : <line x1="1" y1="0" x2="1" y2={length} stroke={color} strokeWidth="1" strokeDasharray="4 3" />
    }
  </svg>
);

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

  return (
    <section id="home" style={{ position: 'relative', marginTop: 0, paddingBottom: 36 }}>

      {/* ═══════════════════════════════════════════════════════
          OUTER DEPTH FRAME
          Flat top (merges flush with orange navbar banner),
          rounded bottom. Orange left glow, cobalt right glow.
      ═══════════════════════════════════════════════════════ */}
      <div style={{
        position: 'relative',
        borderRadius: '0 0 44px 44px',
        padding: '0 10px 12px',          /* no top padding — card sits against navbar */
        background: 'linear-gradient(170deg, #0d0a04 0%, #080c18 50%, #030610 100%)',
        boxShadow: [
          '-10px 16px 48px rgba(255,107,26,0.3)',
          '10px 16px 48px rgba(41,98,255,0.28)',
          '0 32px 80px rgba(0,0,0,0.8)',
        ].join(', '),
      }}>

        {/* Orange left edge glow rail */}
        <div aria-hidden="true" style={{
          position: 'absolute', left: 0, top: '6%', bottom: '6%', width: 12,
          background: 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 50%,#CC4A08 100%)',
          borderRadius: '0 10px 10px 0',
          boxShadow: '6px 0 28px rgba(255,107,26,0.75), 1px 0 0 rgba(255,107,26,0.5)',
        }} />
        {/* Cobalt right edge glow rail */}
        <div aria-hidden="true" style={{
          position: 'absolute', right: 0, top: '6%', bottom: '6%', width: 12,
          background: 'linear-gradient(180deg,#448AFF 0%,#2962FF 50%,#1D4ED8 100%)',
          borderRadius: '10px 0 0 10px',
          boxShadow: '-6px 0 28px rgba(41,98,255,0.75), -1px 0 0 rgba(41,98,255,0.5)',
        }} />

        {/* ═════════════════════════════════════════════════════
            GLASS BENTO CARD — main surface
            Semi-transparent dark glass with soft ambient inner glow.
        ═════════════════════════════════════════════════════ */}
        <div
          className="backdrop-blur-md"
          style={{
            position: 'relative',
            background: 'rgba(10,13,22,0.84)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderTop: '1px solid rgba(255,107,26,0.2)',   /* subtle orange top seam */
            borderRadius: 30,
            padding: '24px 28px 76px',
            overflow: 'visible',
            boxShadow: [
              'inset 0 1px 0 rgba(255,107,26,0.08)',
              'inset 2px 0 40px rgba(255,107,26,0.06)',
              'inset -2px 0 40px rgba(41,98,255,0.06)',
              '0 12px 60px rgba(0,0,0,0.6)',
            ].join(', '),
          }}
        >
          {/* Ambient inner radial tints */}
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 55% 70% at 0% 50%, rgba(255,107,26,0.11) 0%, transparent 60%)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 55% 70% at 100% 50%, rgba(41,98,255,0.11) 0%, transparent 60%)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,107,26,0.05) 0%, transparent 70%)' }} />
          </div>

          {/* Orange capsule accent */}
          <button type="button" onClick={handleReloadBar} title="Boost energy"
            className="hidden sm:block absolute cursor-pointer hover:scale-y-110 transition-transform duration-200"
            style={{
              left: 12, top: '50%', transform: 'translateY(-50%)',
              width: 13, height: 108, borderRadius: 999, border: 'none',
              background: 'linear-gradient(180deg,#FF8533 0%,#E65100 100%)',
              boxShadow: '0 0 20px rgba(255,107,26,0.7), inset 0 1px 0 rgba(255,255,255,0.25)',
              zIndex: 10,
            }}
          />
          {/* Cobalt capsule accent */}
          <button type="button" onClick={() => { setCoinFlip(f=>!f); setCoinCount(c=>c+1); }} title="Collect token"
            className="hidden sm:block absolute cursor-pointer hover:scale-y-110 transition-transform duration-200"
            style={{
              right: 12, top: '50%', transform: 'translateY(-50%)',
              width: 13, height: 108, borderRadius: 999, border: 'none',
              background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
              boxShadow: '0 0 20px rgba(41,98,255,0.7), inset 0 1px 0 rgba(255,255,255,0.18)',
              zIndex: 10,
            }}
          />

          {/* ── 3-Column Grid ───────────────────────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 24, alignItems: 'start', position: 'relative', zIndex: 10 }}>

            {/* ── LEFT: Hanging tag + pixel loading bar ── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 16 }}>

              {/* Star tag hangs above card */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: -40 }}>
                {/* Hook */}
                <div style={{
                  width: 15, height: 15, borderRadius: '50%',
                  border: '1.5px solid rgba(255,107,26,0.55)',
                  background: 'rgba(10,13,22,0.9)',
                  marginTop: 24, flexShrink: 0,
                }} />
                {/* Tag */}
                <button
                  type="button"
                  onClick={() => setTagActive(s => !s)}
                  title="Studio Pass"
                  style={{
                    position: 'relative', width: 46, height: 70,
                    background: tagActive
                      ? 'rgba(255,107,26,0.12)'
                      : 'rgba(8,10,18,0.95)',
                    border: `1.5px solid ${tagActive ? '#FF8533' : 'rgba(255,107,26,0.3)'}`,
                    borderRadius: 14,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transform: tagActive ? 'rotate(380deg)' : 'rotate(26deg)',
                    transition: 'all 0.55s cubic-bezier(.34,1.56,.64,1)',
                    cursor: 'pointer', flexShrink: 0,
                    boxShadow: tagActive
                      ? '0 0 24px rgba(255,107,26,0.8), inset 0 1px 0 rgba(255,255,255,0.1)'
                      : '0 6px 18px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Clip ring */}
                  <span style={{
                    position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                    width: 14, height: 32,
                    border: '3px solid rgba(243,236,218,0.7)', borderRadius: '50%',
                    pointerEvents: 'none',
                  }} />
                  {/* Star icon */}
                  <svg width="22" height="22" viewBox="0 0 24 24"
                    fill="#FF6B1A"
                    style={{ filter: tagActive ? 'drop-shadow(0 0 6px rgba(255,107,26,0.9))' : 'none', transition: 'filter 0.3s' }}>
                    <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                  </svg>
                </button>
              </div>

              {/* 8-bit pixel loading bar */}
              <button
                type="button" onClick={handleReloadBar} title="Recharge"
                style={{ marginTop: 24, cursor: 'pointer', background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
                className="group hover:scale-105 transition-transform duration-200"
              >
                <PixelBar count={loadCount} total={9} />
                <div style={{
                  fontFamily: 'monospace', fontSize: 10,
                  letterSpacing: '0.22em', color: '#8A95A8',
                  marginTop: 7,
                  textTransform: 'uppercase',
                }} className="group-hover:text-[#FF8533] transition-colors">
                  {loadCount >= 9 ? 'READY!' : 'LOADING...'}
                </div>
              </button>

              {/* Circuit traces */}
              <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8, opacity: 0.6 }}>
                <CircuitTrace length={80} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,107,26,0.5)', boxShadow: '0 0 6px rgba(255,107,26,0.6)' }} />
                  <CircuitTrace length={56} color="rgba(255,107,26,0.2)" />
                </div>
                <CircuitTrace length={48} color="rgba(41,98,255,0.18)" />
              </div>
            </div>

            {/* ── CENTER: Portrait ──────────────────────── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 6 }}>
              <div style={{ position: 'relative' }}>

                {/* Portrait circle */}
                <button
                  type="button"
                  onClick={() => { setPortraitPulse(true); setTimeout(() => setPortraitPulse(false), 500); }}
                  title="Hi, I'm Spikey!"
                  style={{
                    position: 'relative', width: 250, height: 250, flexShrink: 0,
                    borderRadius: '50%',
                    border: '5px solid rgba(10,13,22,0.98)',
                    overflow: 'hidden', cursor: 'pointer',
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                    background: 'radial-gradient(circle at 50% 42%, #1e2848 0%, rgba(41,98,255,0.18) 55%, #080c18 100%)',
                    boxShadow: [
                      '0 0 0 3px #FF6B1A',
                      '0 0 0 5px rgba(255,107,26,0.25)',
                      '0 0 48px rgba(255,107,26,0.35)',
                      '0 24px 56px rgba(0,0,0,0.8)',
                    ].join(', '),
                    transform: portraitPulse ? 'scale(1.05) rotate(1.5deg)' : 'scale(1)',
                    transition: 'transform 0.3s cubic-bezier(.34,1.56,.64,1)',
                    imageRendering: 'auto',
                  }}
                >
                  {/* Halftone overlay */}
                  <HalftoneOverlay />

                  {/* Orange burst lines */}
                  <svg style={{ position: 'absolute', top: -6, right: -38, width: 56, height: 56, overflow: 'visible', zIndex: 20, pointerEvents: 'none' }} viewBox="0 0 50 50" fill="none">
                    <line x1="6"  y1="14" x2="22" y2="4"  stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="12" y1="24" x2="38" y2="17" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="14" y1="35" x2="34" y2="40" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                  </svg>

                  <img src={PORTRAIT_SRC} alt="Spikey Siva"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', userSelect: 'none', zIndex: 1 }}
                    draggable={false}
                  />
                </button>

                {/* Retro brush-script wordmark spanning lower portrait edge */}
                <div
                  aria-label="Spikey® script wordmark"
                  style={{
                    position: 'absolute',
                    bottom: '-1.8rem', left: '50%',
                    transform: 'translateX(-50%) rotate(-5deg)',
                    zIndex: 30, whiteSpace: 'nowrap',
                    pointerEvents: 'none', userSelect: 'none',
                  }}
                >
                  <span style={{
                    fontFamily: "'Alex Brush', cursive",
                    fontWeight: 400,
                    fontSize: 'clamp(4rem, 7.5vw, 5.5rem)',
                    color: '#FF6B1A',
                    lineHeight: 1,
                    textShadow: [
                      '0 0 30px rgba(255,107,26,0.6)',
                      '0 0 60px rgba(255,107,26,0.25)',
                      '0 4px 20px rgba(0,0,0,0.95)',
                    ].join(', '),
                  }}>
                    Spikey
                  </span>
                  <sup style={{
                    fontFamily: "'Alex Brush', cursive", fontWeight: 400,
                    fontSize: 'clamp(1.5rem,2.8vw,2.2rem)',
                    color: '#FF8533', marginLeft: -6,
                    verticalAlign: 'super',
                    textShadow: '0 0 14px rgba(255,107,26,0.55), 0 2px 8px rgba(0,0,0,0.9)',
                  }}>
                    ®
                  </sup>
                </div>
              </div>
            </div>

            {/* ── RIGHT: 8-bit coin + circuit accents ──── */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingRight: 16, paddingTop: 10 }}>

              {/* Circuit trace accents */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', opacity: 0.55, marginBottom: 14 }}>
                <CircuitTrace length={72} color="rgba(41,98,255,0.3)" />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <CircuitTrace length={52} color="rgba(41,98,255,0.2)" />
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(41,98,255,0.5)', boxShadow: '0 0 6px rgba(41,98,255,0.6)' }} />
                </div>
              </div>

              {/* 8-bit gold coin */}
              <PixelCoin
                flipped={coinFlip}
                count={coinCount}
                onClick={() => { setCoinFlip(f=>!f); setCoinCount(c=>c+1); }}
              />

              {/* Lower circuit trace */}
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', opacity: 0.4 }}>
                <CircuitTrace length={60} color="rgba(255,107,26,0.22)" />
                <CircuitTrace length={40} color="rgba(41,98,255,0.18)" />
              </div>
            </div>
          </div>

          {/* ── Services row ────────────────────────────── */}
          <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: 90 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '4px 6px', padding: '0 16px' }}>
              {SERVICES.map((svc, i) => (
                <React.Fragment key={svc}>
                  <span style={{
                    fontFamily: 'monospace', fontSize: 10,
                    letterSpacing: '0.06em',
                    color: '#8A95A8',
                    textTransform: 'uppercase',
                  }}>
                    {svc}
                  </span>
                  {i < SERVICES.length - 1 && (
                    <span style={{ color: 'rgba(41,98,255,0.4)', fontSize: 10, userSelect: 'none' }}>·</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* CREATIVE PORTFOLIO CTA */}
            <button
              type="button" onClick={onOpenReel}
              className="cursor-pointer group"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                marginTop: 12,
                fontFamily: 'monospace', fontSize: 11,
                letterSpacing: '0.32em', textTransform: 'uppercase',
                color: '#EAE7D8',
                background: 'none', border: 'none', cursor: 'pointer',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#FF8533'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#EAE7D8'; }}
            >
              CREATIVE PORTFOLIO
              <span style={{ color: '#FF6B1A', letterSpacing: 0, fontSize: 14 }}>↗</span>
            </button>
          </div>

          {/* ── Bottom pill ─────────────────────────────── */}
          <div
            style={{
              position: 'absolute', bottom: -24, left: '50%', transform: 'translateX(-50%)',
              zIndex: 20,
              display: 'inline-flex', alignItems: 'center', gap: 4,
              borderRadius: 999,
              background: 'rgba(8,10,18,0.96)',
              backdropFilter: 'blur(12px)',
              border: '1.5px solid rgba(255,107,26,0.7)',
              padding: '7px 8px',
              boxShadow: '0 0 24px rgba(255,107,26,0.2), 0 16px 40px rgba(0,0,0,0.7)',
            }}
          >
            {Object.keys(PILL_MODES).map((mode, idx, arr) => {
              const isSelected = activeMode === mode;
              return (
                <React.Fragment key={mode}>
                  <button
                    type="button"
                    onClick={() => setActiveMode(mode)}
                    style={{
                      padding: '7px 22px', borderRadius: 999,
                      fontSize: 12, fontFamily: "'Space Grotesk',sans-serif",
                      fontWeight: isSelected ? 700 : 500,
                      letterSpacing: '0.04em',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      border: 'none',
                      background: isSelected ? '#FF6B1A' : 'transparent',
                      color: isSelected ? '#0A0B10' : 'rgba(243,236,218,0.85)',
                      boxShadow: isSelected ? '0 0 20px rgba(255,107,26,0.55), inset 0 1px 0 rgba(255,255,255,0.15)' : 'none',
                    }}
                    onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.color='#FF8533'; e.currentTarget.style.background='rgba(255,107,26,0.08)'; }}}
                    onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.color='rgba(243,236,218,0.85)'; e.currentTarget.style.background='transparent'; }}}
                  >
                    {mode}
                  </button>
                  {idx < arr.length - 1 && (
                    <span style={{ color: 'rgba(255,255,255,0.18)', fontSize: 12, userSelect: 'none' }}>|</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

        </div>{/* /glass card */}
      </div>{/* /outer frame */}
    </section>
  );
}
