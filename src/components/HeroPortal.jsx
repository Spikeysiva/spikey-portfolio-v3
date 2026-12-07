import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';
const PILL_MODES = { Design: {}, Edit: {}, Create: {}, Brand: {} };
const SERVICES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

/* ── 8-bit pixel loading bar ─────────────────────────── */
const PixelBar = ({ count = 6, total = 9 }) => (
  <div style={{ display: 'flex', gap: 3 }}>
    {Array.from({ length: total }).map((_, i) => (
      <span key={i} style={{
        display: 'block', width: 14, height: 14, borderRadius: 2,
        background: i < count ? 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 100%)' : 'rgba(255,107,26,0.1)',
        border: `1px solid ${i < count ? 'rgba(255,107,26,0.5)' : 'rgba(255,107,26,0.12)'}`,
        boxShadow: i < count ? '0 0 6px rgba(255,107,26,0.4)' : 'none',
      }} />
    ))}
  </div>
);

/* ── Glowing gold coin ───────────────────────────────── */
const PixelCoin = ({ flipped, count, onClick }) => (
  <button type="button" onClick={onClick} title="Flip coin"
    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'center' }}
    className="group hover:scale-110 transition-transform duration-300"
  >
    <div style={{
      width: 68, height: 68, borderRadius: '50%',
      background: 'conic-gradient(from 180deg,#FFE87A,#FFB703,#E88000,#FFE87A)',
      padding: 3, border: '2px solid rgba(255,230,100,0.6)',
      boxShadow: '0 0 32px rgba(255,183,3,0.65)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'transform 0.5s',
      transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
    }}>
      <div style={{
        width: '100%', height: '100%', borderRadius: '50%',
        background: 'radial-gradient(circle at 38% 36%,#FFD54F,#E65100)',
        border: '2px solid rgba(120,53,15,0.6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', fontWeight: 900, fontSize: 22, color: '#78350F',
      }}>
        {flipped ? '₹' : 'C'}
      </div>
    </div>
    <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.15em', color: '#FFB703', marginTop: 5 }}>
      ×{count}
    </div>
  </button>
);

/* ── Halftone vignette on portrait ───────────────────── */
const HalftoneOverlay = () => (
  <div aria-hidden="true" style={{
    position: 'absolute', inset: 0, borderRadius: '50%',
    background: 'radial-gradient(circle,transparent 30%,rgba(10,11,20,0.35) 100%)',
    mixBlendMode: 'multiply', pointerEvents: 'none', zIndex: 2,
  }} />
);

/* ── Short dashed circuit trace ──────────────────────── */
const Trace = ({ w = 60, color = 'rgba(41,98,255,0.22)' }) => (
  <svg width={w} height={2} style={{ display: 'block' }} aria-hidden="true">
    <line x1="0" y1="1" x2={w} y2="1" stroke={color} strokeWidth="1" strokeDasharray="4 3" />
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
      step += 1; setLoadCount(step);
      if (step >= 9) { clearInterval(timer); setTimeout(() => setLoadCount(6), 700); }
    }, 85);
  };

  return (
    <section id="home" style={{ position: 'relative', marginTop: 0 }}>

      {/* ═══════════════════════════════════════════════════════════
          LAYER 0 — SCULPTED BACKING PLATE
          Orange left wing + Cobalt right wing + sculpted cobalt
          bottom lip with twin circular notches flanking center.
          Extends slightly wider than the glass card via negative margin.
      ═══════════════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '0 -6px',          /* 6px wider than glass card on each side */
          bottom: 32,               /* stops above pill so pill floats free  */
          zIndex: 0,
          borderRadius: '0 0 44px 44px',
          overflow: 'hidden',
        }}
      >
        {/* Orange left wing */}
        <div style={{
          position: 'absolute', left: 0, top: '5%', bottom: '8%', width: 20,
          background: 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 50%,#CC4A08 100%)',
          borderRadius: '0 12px 12px 0',
          boxShadow: '6px 0 28px rgba(255,107,26,0.8)',
        }} />
        {/* Cobalt right wing */}
        <div style={{
          position: 'absolute', right: 0, top: '5%', bottom: '8%', width: 20,
          background: 'linear-gradient(180deg,#448AFF 0%,#2962FF 50%,#1D4ED8 100%)',
          borderRadius: '12px 0 0 12px',
          boxShadow: '-6px 0 28px rgba(41,98,255,0.8)',
        }} />
        {/* Cobalt bottom lip — stepped cutout shape */}
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0, height: 56,
          background: 'linear-gradient(180deg,rgba(13,20,52,0) 0%,#0a1232 50%,#071028 100%)',
          borderRadius: '0 0 44px 44px',
        }}>
          {/* Twin circular notches flanking center pill slot */}
          <div style={{
            position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', alignItems: 'center', gap: 108,
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#0E1015',
              border: '2px solid rgba(41,98,255,0.4)',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.8), 0 0 12px rgba(41,98,255,0.3)',
            }} />
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: '#0E1015',
              border: '2px solid rgba(41,98,255,0.4)',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.8), 0 0 12px rgba(41,98,255,0.3)',
            }} />
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          LAYER 10 — MAIN GLASS HERO CARD
          Semi-transparent dark glass, backdrop-blur, crisp border.
          overflow: visible so star-tag clip overlaps top edge.
      ═══════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          marginTop: 0,
          marginBottom: 36,
          background: 'rgba(15,18,28,0.72)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 30,
          padding: '24px 28px 72px',
          overflow: 'visible',
          boxShadow: [
            /* warm orange inner L edge */
            'inset 8px 0 48px rgba(255,107,26,0.09)',
            /* cool cobalt inner R edge */
            'inset -8px 0 48px rgba(41,98,255,0.09)',
            'inset 0 1px 0 rgba(255,255,255,0.06)',
            '0 16px 56px rgba(0,0,0,0.65)',
          ].join(', '),
        }}
      >
        {/* Inner ambient radial tints */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 70% at 0% 50%,rgba(255,107,26,0.12) 0%,transparent 55%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 70% at 100% 50%,rgba(41,98,255,0.12) 0%,transparent 55%)' }} />
        </div>

        {/* Orange vertical capsule — click recharges bar */}
        <button type="button" onClick={handleReloadBar} title="Boost energy"
          style={{
            position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)',
            width: 13, height: 110, borderRadius: 999, border: 'none', zIndex: 12,
            background: 'linear-gradient(180deg,#FF8533 0%,#E65100 100%)',
            boxShadow: '0 0 20px rgba(255,107,26,0.7),inset 0 1px 0 rgba(255,255,255,0.25)',
            cursor: 'pointer',
          }}
          className="hidden sm:block hover:scale-y-110 transition-transform duration-200"
        />
        {/* Cobalt vertical capsule */}
        <button type="button" onClick={() => { setCoinFlip(f=>!f); setCoinCount(c=>c+1); }} title="Collect token"
          style={{
            position: 'absolute', right: 11, top: '50%', transform: 'translateY(-50%)',
            width: 13, height: 110, borderRadius: 999, border: 'none', zIndex: 12,
            background: 'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
            boxShadow: '0 0 20px rgba(41,98,255,0.7),inset 0 1px 0 rgba(255,255,255,0.18)',
            cursor: 'pointer',
          }}
          className="hidden sm:block hover:scale-y-110 transition-transform duration-200"
        />

        {/* ── 3-Column Layout ───────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 24, alignItems: 'start', position: 'relative', zIndex: 10 }}>

          {/* LEFT: Hanging star tag + pixel bar + traces */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 18 }}>

            {/* Star tag — overflows card top (overflow:visible) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: -40 }}>
              <div style={{
                width: 15, height: 15, borderRadius: '50%',
                border: '1.5px solid rgba(255,107,26,0.55)',
                background: 'rgba(10,13,22,0.9)',
                marginTop: 24, flexShrink: 0,
              }} />
              <button type="button" onClick={() => setTagActive(s => !s)} title="Studio Pass"
                style={{
                  position: 'relative', width: 46, height: 70,
                  background: tagActive ? 'rgba(255,107,26,0.12)' : 'rgba(8,10,18,0.95)',
                  border: `1.5px solid ${tagActive ? '#FF8533' : 'rgba(255,107,26,0.3)'}`,
                  borderRadius: 14,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transform: tagActive ? 'rotate(380deg)' : 'rotate(26deg)',
                  transition: 'all 0.55s cubic-bezier(.34,1.56,.64,1)',
                  cursor: 'pointer', flexShrink: 0,
                  boxShadow: tagActive ? '0 0 24px rgba(255,107,26,0.8)' : '0 6px 18px rgba(0,0,0,0.5)',
                }}
              >
                <span style={{
                  position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                  width: 14, height: 32, border: '3px solid rgba(243,236,218,0.7)', borderRadius: '50%', pointerEvents: 'none',
                }} />
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6B1A"
                  style={{ filter: tagActive ? 'drop-shadow(0 0 6px rgba(255,107,26,0.9))' : 'none', transition: 'filter 0.3s' }}>
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                </svg>
              </button>
            </div>

            {/* Pixel loading bar */}
            <button type="button" onClick={handleReloadBar} title="Recharge"
              style={{ marginTop: 24, cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
              className="group hover:scale-105 transition-transform duration-200"
            >
              <PixelBar count={loadCount} total={9} />
              <div style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.22em', color: '#8A95A8', marginTop: 7 }}
                className="group-hover:text-[#FF8533] transition-colors">
                {loadCount >= 9 ? 'READY!' : 'LOADING...'}
              </div>
            </button>

            {/* Decorative circuit traces */}
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8, opacity: 0.5 }}>
              <Trace w={80} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,107,26,0.5)', boxShadow: '0 0 5px rgba(255,107,26,0.5)' }} />
                <Trace w={56} color="rgba(255,107,26,0.2)" />
              </div>
              <Trace w={48} color="rgba(41,98,255,0.18)" />
            </div>
          </div>

          {/* CENTER: Portrait + wordmark */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 6 }}>
            <div style={{ position: 'relative' }}>

              {/* Circular portrait */}
              <button type="button"
                onClick={() => { setPortraitPulse(true); setTimeout(() => setPortraitPulse(false), 500); }}
                title="Hi, I'm Spikey!"
                style={{
                  position: 'relative', width: 250, height: 250, flexShrink: 0,
                  borderRadius: '50%',
                  border: '5px solid rgba(10,13,22,0.98)',
                  overflow: 'hidden', cursor: 'pointer',
                  display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                  background: 'radial-gradient(circle at 50% 42%,#1e2848 0%,rgba(41,98,255,0.18) 55%,#080c18 100%)',
                  boxShadow: '0 0 0 3px #FF6B1A,0 0 0 5px rgba(255,107,26,0.25),0 0 48px rgba(255,107,26,0.35),0 24px 56px rgba(0,0,0,0.8)',
                  transform: portraitPulse ? 'scale(1.05) rotate(1.5deg)' : 'scale(1)',
                  transition: 'transform 0.3s cubic-bezier(.34,1.56,.64,1)',
                }}
              >
                <HalftoneOverlay />
                {/* Orange burst lines — overflow:visible escape */}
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

              {/* Alex Brush script wordmark overlapping lower portrait */}
              <div aria-label="Spikey® wordmark" style={{
                position: 'absolute', bottom: '-1.8rem', left: '50%',
                transform: 'translateX(-50%) rotate(-5deg)',
                zIndex: 30, whiteSpace: 'nowrap', pointerEvents: 'none', userSelect: 'none',
              }}>
                <span style={{
                  fontFamily: "'Alex Brush', cursive", fontWeight: 400,
                  fontSize: 'clamp(4rem,7.5vw,5.5rem)', color: '#FF6B1A', lineHeight: 1,
                  textShadow: '0 0 30px rgba(255,107,26,0.6),0 0 60px rgba(255,107,26,0.25),0 4px 20px rgba(0,0,0,0.95)',
                }}>
                  Spikey
                </span>
                <sup style={{
                  fontFamily: "'Alex Brush', cursive", fontWeight: 400,
                  fontSize: 'clamp(1.5rem,2.8vw,2.2rem)', color: '#FF8533', marginLeft: -6,
                  verticalAlign: 'super',
                  textShadow: '0 0 14px rgba(255,107,26,0.55),0 2px 8px rgba(0,0,0,0.9)',
                }}>
                  ®
                </sup>
              </div>
            </div>
          </div>

          {/* RIGHT: Traces + coin */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingRight: 18, paddingTop: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', opacity: 0.5, marginBottom: 14 }}>
              <Trace w={72} color="rgba(41,98,255,0.3)" />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Trace w={52} color="rgba(41,98,255,0.2)" />
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(41,98,255,0.5)', boxShadow: '0 0 5px rgba(41,98,255,0.5)' }} />
              </div>
            </div>

            <PixelCoin flipped={coinFlip} count={coinCount}
              onClick={() => { setCoinFlip(f=>!f); setCoinCount(c=>c+1); }}
            />

            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end', opacity: 0.4 }}>
              <Trace w={60} color="rgba(255,107,26,0.22)" />
              <Trace w={40} color="rgba(41,98,255,0.18)" />
            </div>
          </div>
        </div>

        {/* ── Services + CTA ──────────────────────────── */}
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: 90 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '4px 6px', padding: '0 16px' }}>
            {SERVICES.map((svc, i) => (
              <React.Fragment key={svc}>
                <span style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '0.06em', color: '#8A95A8', textTransform: 'uppercase' }}>
                  {svc}
                </span>
                {i < SERVICES.length - 1 && <span style={{ color: 'rgba(41,98,255,0.4)', fontSize: 10 }}>·</span>}
              </React.Fragment>
            ))}
          </div>
          <button type="button" onClick={onOpenReel}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 12, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'monospace', fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#EAE7D8', transition: 'color 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#FF8533'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#EAE7D8'; }}
          >
            CREATIVE PORTFOLIO <span style={{ color: '#FF6B1A', letterSpacing: 0, fontSize: 14 }}>↗</span>
          </button>
        </div>

        {/* ── Bottom interactive mode pill ────────────── */}
        <div style={{
          position: 'absolute', bottom: -24, left: '50%', transform: 'translateX(-50%)',
          zIndex: 20,
          display: 'inline-flex', alignItems: 'center', gap: 4,
          borderRadius: 999,
          background: 'rgba(8,10,18,0.96)',
          backdropFilter: 'blur(12px)',
          border: '1.5px solid rgba(255,107,26,0.7)',
          padding: '7px 8px',
          boxShadow: '0 0 24px rgba(255,107,26,0.2),0 16px 40px rgba(0,0,0,0.7)',
          whiteSpace: 'nowrap',
        }}>
          {Object.keys(PILL_MODES).map((mode, idx, arr) => {
            const sel = activeMode === mode;
            return (
              <React.Fragment key={mode}>
                <button type="button" onClick={() => setActiveMode(mode)}
                  style={{
                    padding: '7px 20px', borderRadius: 999,
                    fontSize: 12, fontFamily: "'Space Grotesk',sans-serif",
                    fontWeight: sel ? 700 : 500,
                    letterSpacing: '0.04em',
                    cursor: 'pointer', border: 'none', transition: 'all 0.2s',
                    background: sel ? '#FF6B1A' : 'transparent',
                    color: sel ? '#0A0B10' : 'rgba(243,236,218,0.85)',
                    boxShadow: sel ? '0 0 20px rgba(255,107,26,0.55),inset 0 1px 0 rgba(255,255,255,0.15)' : 'none',
                  }}
                  onMouseEnter={e => { if (!sel) { e.currentTarget.style.color='#FF8533'; e.currentTarget.style.background='rgba(255,107,26,0.08)'; }}}
                  onMouseLeave={e => { if (!sel) { e.currentTarget.style.color='rgba(243,236,218,0.85)'; e.currentTarget.style.background='transparent'; }}}
                >
                  {mode}
                </button>
                {idx < arr.length - 1 && <span style={{ color: 'rgba(255,255,255,0.18)', fontSize: 12 }}>|</span>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
      {/* end glass card */}
    </section>
  );
}
