import React, { useState, useRef } from 'react';
import TechText from './TechText';

/* ─── constants ───────────────────────────────────────── */
const MODES    = ['Design', 'Edit', 'Create', 'Brand'];
const SERVICES = [
  'Logo Design','Brand Identity','Business Card Design',
  'Brochures & Pamphlets','Catalog Design','Video Editing',
  '2D Animation','Illustration','Packaging Design',
  'Product Design','Social Media Content','Print Media',
];

/* ─── micro: 8-bit pixel bar ──────────────────────────── */
function PixelBar({ n = 6, total = 9 }) {
  return (
    <div style={{ display:'flex', gap:3 }}>
      {Array.from({ length: total }).map((_,i) => (
        <span key={i} style={{
          display:'block', width:13, height:13, borderRadius:2,
          background: i < n
            ? 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 100%)'
            : 'rgba(255,107,26,.1)',
          border:`1px solid ${i < n ? 'rgba(255,107,26,.55)' : 'rgba(255,107,26,.12)'}`,
          boxShadow: i < n ? '0 0 5px rgba(255,107,26,.4)' : 'none',
          transition:'background .15s, box-shadow .15s',
        }}/>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FLIP CARD FRONT — portrait layer
   Layer 1 : cream base card
   Layer 2 : /assets/spikey-color-portrait.png  (translateZ 35px)
   The 3D props are rendered as back/front siblings outside
   the card — see PropsFrameBack / PropsFrameFront below.
═══════════════════════════════════════════════════════ */
function FlipCardFront() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      backfaceVisibility: 'hidden',
      WebkitBackfaceVisibility: 'hidden',
      borderRadius: 24,
      background: '#F5F0E1',
      boxShadow: '0 25px 60px rgba(0,0,0,0.65)',
      overflow: 'visible',
      transformStyle: 'preserve-3d',
    }}>
      {/* Base cream surface */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 24,
        background: 'linear-gradient(160deg,#F9F5EC 0%,#EDE8D8 100%)',
        boxShadow: 'inset 0 2px 12px rgba(0,0,0,.07)',
        zIndex: 1,
      }}/>

      {/* Portrait image — popping above card surface */}
      <img
        src="/assets/spikey-color-portrait.png"
        alt="SPIKEY Designer Portrait"
        style={{
          position: 'absolute',
          bottom: '-5%', left: '50%',
          transform: 'translateX(-50%) translateZ(35px)',
          width: '90%', height: '110%',
          objectFit: 'contain', objectPosition: 'bottom center',
          display: 'block', userSelect: 'none',
          filter: 'drop-shadow(0 14px 28px rgba(0,0,0,.55))',
          zIndex: 3, pointerEvents: 'none',
        }}
        draggable={false}
        onError={e => {
          e.currentTarget.src = '/spikey-portrait.png';
          e.currentTarget.style.objectFit = 'cover';
          e.currentTarget.style.objectPosition = 'top center';
          e.currentTarget.style.height = '100%';
          e.currentTarget.style.bottom = '0';
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROPS FRAME OVERLAY — split into two z-layers

   The PNG (image_a416503d_2.png, ~1:1 square) has:
     • Upper ~55% → Ai / Ps / CorelDRAW balloon (top-left)
                     Ae / Pr / DaVinci aperture  (top-right)
     • Lower ~45% → pen tablet · paint wave · easel

   We render the same image TWICE with clip-path so:
     BACK  (z: 5)  upper portion — behind the card
                   portrait face is fully unoccluded
     FRONT (z: 30) lower portion — in front of the card
                   overlaps only outer/lower card edges

   Both layers: pointer-events:none, background:transparent,
   no border box, identical sizing/position.
═══════════════════════════════════════════════════════ */

/* Shared base style for both layers — call with extra overrides */
const OVERLAY_BASE = {
  position:      'absolute',
  top:           '50%',
  left:          '50%',
  /* 165% so the frame comfortably bleeds outside card edges */
  width:         '165%',
  height:        '165%',
  transform:     'translate(-50%, -50%)',
  objectFit:     'contain',
  background:    'transparent',
  pointerEvents: 'none',
  userSelect:    'none',
  animation:     'propsFrameFloat 6s ease-in-out infinite',
};

function PropsFrameBack() {
  return (
    <img
      src="/assets/spikey-3d-props-overlay.png"
      alt="" aria-hidden="true" draggable={false}
      style={{
        ...OVERLAY_BASE,
        /* Behind the flip-card wrapper (z:10) */
        zIndex: 5,
        /*
          Show only the upper 55% of the image — the icon cluster.
          clip-path polygon: full-width, top-to-55%-height strip.
          The lower tools (tablet / wave / easel) are hidden here
          so they don't peek out behind the card bottom edge.
        */
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 55%, 0% 55%)',
      }}
      onError={e => { e.currentTarget.style.display = 'none'; }}
    />
  );
}

function PropsFrameFront() {
  return (
    <img
      src="/assets/spikey-3d-props-overlay.png"
      alt="" aria-hidden="true" draggable={false}
      style={{
        ...OVERLAY_BASE,
        /*
          In front of everything in the stage — the card itself
          sits at z:10 inside a perspective wrapper, so z:30 here
          (on the stage's stacking context) puts this on top.
        */
        zIndex: 30,
        /*
          Show only the lower 45% of the image — tablet/wave/easel.
          Clips away the icon cluster so it doesn't double-render
          over the card face.
          A slight feather: start the clip at 48% (small overlap
          with the back layer) so there's no visible gap seam.
        */
        clipPath: 'polygon(0% 48%, 100% 48%, 100% 100%, 0% 100%)',
      }}
      onError={e => { e.currentTarget.style.display = 'none'; }}
    />
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [mode,        setMode]        = useState(activeMode ?? 'Design');
  const [bars,        setBars]        = useState(6);
  const [boost,       setBoost]       = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);

  /* Smooth mouse-tilt physics */
  const tiltRef   = useRef({ rx: 0, ry: 0 });
  const tiltDiv   = useRef(null);
  const tiltRaf   = useRef(null);
  const flipTimer = useRef(null);

  const applyTilt = () => {
    if (tiltDiv.current) {
      const { rx, ry } = tiltRef.current;
      tiltDiv.current.style.transform =
        `rotate(-8deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  };

  const handleTiltMove = (e) => {
    if (cardFlipped) return;
    const rect   = e.currentTarget.getBoundingClientRect();
    const nx     = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
    const ny     = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
    const target = { rx: -ny * 8, ry: nx * 8 };
    const lerp   = (a, b, t) => a + (b - a) * t;
    const tick   = () => {
      tiltRef.current.rx = lerp(tiltRef.current.rx, target.rx, 0.12);
      tiltRef.current.ry = lerp(tiltRef.current.ry, target.ry, 0.12);
      applyTilt();
      const dr = Math.abs(tiltRef.current.rx - target.rx)
               + Math.abs(tiltRef.current.ry - target.ry);
      if (dr > 0.05) tiltRaf.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(tiltRaf.current);
    tiltRaf.current = requestAnimationFrame(tick);
  };

  const handleTiltLeave = () => {
    if (cardFlipped) return;
    const reset = () => {
      tiltRef.current.rx *= 0.85;
      tiltRef.current.ry *= 0.85;
      applyTilt();
      if (Math.abs(tiltRef.current.rx) + Math.abs(tiltRef.current.ry) > 0.05)
        tiltRaf.current = requestAnimationFrame(reset);
    };
    cancelAnimationFrame(tiltRaf.current);
    tiltRaf.current = requestAnimationFrame(reset);
  };

  /* Full .7s easing flip in both directions */
  const handleFlip = () => {
    cancelAnimationFrame(tiltRaf.current);
    clearTimeout(flipTimer.current);
    const el = tiltDiv.current;
    if (el) {
      tiltRef.current = { rx: 0, ry: 0 };
      el.style.transition = 'transform .7s cubic-bezier(.4,0,.2,1)';
      el.style.transform  = `rotate(-8deg) rotateY(${cardFlipped ? '0' : '180'}deg)`;
      flipTimer.current = setTimeout(() => { el.style.transition = 'none'; }, 750);
    }
    setCardFlipped(f => !f);
  };

  const handleModeChange = (m) => { setMode(m); onModeChange?.(m); };

  const rechargeRef = useRef(null);
  const recharge = () => {
    if (rechargeRef.current) return;
    setBoost(false); setBars(1);
    let s = 1;
    rechargeRef.current = setInterval(() => {
      s++; setBars(s);
      if (s >= 9) {
        clearInterval(rechargeRef.current);
        rechargeRef.current = null;
        setBoost(true);
        setTimeout(() => { setBoost(false); setBars(6); }, 900);
      }
    }, 85);
  };

  return (
    <section
      id="home"
      style={{ position: 'relative', overflowX: 'clip', paddingBottom: 48 }}
    >
      {/* ── keyframes ── */}
      <style>{`
        @keyframes propsFrameFloat {
          0%,100% { transform: translate(-50%,-50%) translateY(0px); }
          50%      { transform: translate(-50%,-50%) translateY(-8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          img[src*="spikey-3d-props-overlay"] { animation: none !important; }
        }
      `}</style>

      {/* ── Ambient orange/cobalt wash on dark canvas ── */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background:
          'radial-gradient(38% 42% at 12% 30%, rgba(255,107,26,.14) 0%, transparent 70%),' +
          'radial-gradient(34% 40% at 88% 62%, rgba(41,98,255,.13) 0%, transparent 70%),' +
          'radial-gradient(24% 26% at 55% 8%,  rgba(245,240,225,.05) 0%, transparent 70%)',
      }}/>

      {/* ── Split two-column layout ── */}
      <div
        className="relative flex flex-col lg:flex-row gap-6"
        style={{
          minHeight: 'clamp(360px,60vw,520px)',
          padding: 'clamp(8px,2vw,24px) clamp(16px,3vw,36px) 0',
          zIndex: 1,
        }}
      >

        {/* ══════════════════════════════════════════════
            LEFT — props PNG frame + slanted flip card
        ══════════════════════════════════════════════ */}
        <div
          className="flex-1 lg:max-w-[52%] relative flex items-center justify-center"
          style={{ minHeight: 'clamp(300px,45vw,500px)' }}
          onMouseMove={handleTiltMove}
          onMouseLeave={handleTiltLeave}
        >
          {/*
            Stage: contains both the PNG frame overlay AND the
            flip card. The stage is sized to give the PNG room
            to bleed outside the card on all sides.
          */}
          <div style={{
            position: 'relative',
            width:  'clamp(300px,42vw,480px)',
            height: 'clamp(340px,50vw,540px)',
          }}>

            {/* ── Back layer: upper icon cluster (z:5, behind card) ── */}
            <PropsFrameBack />

            {/* ── Slanted flip card (z:10) ── */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
              perspective: '1200px',
              zIndex: 10,
            }}>
              <div
                ref={tiltDiv}
                onClick={handleFlip}
                role="button"
                tabIndex={0}
                aria-label={cardFlipped ? 'Click to see portrait' : 'Click to see About Me'}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleFlip(); }}
                style={{
                  position: 'relative',
                  width: 'clamp(190px,24vw,270px)',
                  aspectRatio: '3/4',
                  cursor: 'pointer',
                  transformStyle: 'preserve-3d',
                  transform: `rotate(-8deg) rotateY(${cardFlipped ? '180deg' : '0deg'})`,
                  transition: 'none',
                }}
              >
                {/* Front face — portrait */}
                <FlipCardFront />

                {/* Back face — About Me */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  borderRadius: 24,
                  background: '#F5F0E1',
                  boxShadow: '0 32px 80px rgba(0,0,0,.55)',
                  padding: 'clamp(16px,2.5vw,24px)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  overflow: 'hidden',
                }}>
                  <div style={{ height: 4, background: 'linear-gradient(90deg,#FF6B1A,#2962FF)', borderRadius: 2, marginBottom: 12 }}/>
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 3 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="10" r="4" stroke="#FF6B1A" strokeWidth="2"/>
                        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight: 900, fontSize: 'clamp(.9rem,2vw,1.1rem)', color: '#141720' }}>ABOUT ME</span>
                    </div>
                    <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight: 800, fontSize: '.62rem', letterSpacing: '.14em', textTransform: 'uppercase', color: '#FF6B1A' }}>
                      CREATIVE DESIGNER &amp; DEVELOPER
                    </div>
                  </div>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 'clamp(.68rem,1.2vw,.8rem)', lineHeight: 1.6, color: 'rgba(20,23,32,.8)', flex: 1 }}>
                    Hi, I'm Spikey. I create visual identities, animations, and digital experiences. Specialised in branding, video editing, and motion design.
                  </p>
                  <div style={{ height: 1, background: 'rgba(20,23,32,.12)', margin: '8px 0' }}/>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {[
                      ['ROLE',      'Creative Director'],
                      ['BASED',     'Chennai, India'],
                      ['EXPERTISE', 'Brand · Motion · 3D'],
                    ].map(([l, v]) => (
                      <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontFamily: 'monospace', fontSize: '.55rem', letterSpacing: '.1em', color: 'rgba(20,23,32,.4)', textTransform: 'uppercase', width: 46, flexShrink: 0 }}>{l}</span>
                        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '.68rem', color: '#141720' }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ height: 4, background: 'linear-gradient(90deg,#2962FF,#FF6B1A)', borderRadius: 2, marginTop: 12 }}/>
                </div>
              </div>
            </div>{/* end flip card perspective wrapper */}

            {/* ── Front layer: lower tablet/wave/easel (z:30, in front of card) ── */}
            <PropsFrameFront />

          </div>

        {/* ══════════════════════════════════════════════
            RIGHT — SPIKEY wordmark · services · CTA · bar
        ══════════════════════════════════════════════ */}
        <div className="flex-1 lg:max-w-[52%] flex flex-col justify-between gap-4 py-2">

          {/* TechText SPIKEY wordmark */}
          <div className="w-full relative" style={{ height: 'clamp(120px,18vw,260px)', overflowX: 'clip', flexShrink: 0 }}>
            <TechText
              text="SPIKEY" color="#F5F0E1" accentColor="#FF6B1A"
              reveal="letter" selection={true} labels={true} specks={15}
              clickKick={true} draggable={true} bounce={0.4} sweep={true}
              fontSize={150} fontWeight={700} align="center" softness={0.7}
              reach={200} speed={1} strokeWidth={1.5} lineStyle="dashed"
              dashLength={4} dashGap={2} intro="none" guides={false}
            />
          </div>

          {/* 12 dot-separated services + CREATIVE PORTFOLIO ↗ */}
          <div className="flex flex-col items-center text-center">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '3px 5px', padding: '0 8px' }}>
              {SERVICES.map((s, i) => (
                <React.Fragment key={s}>
                  <span
                    role="button" tabIndex={0}
                    style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '.08em', color: 'rgba(200,205,220,.75)', textTransform: 'uppercase', cursor: 'pointer', transition: 'color .18s' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#FF8533'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(200,205,220,.75)'; }}
                  >{s}</span>
                  {i < SERVICES.length - 1 && (
                    <span aria-hidden="true" style={{ color: 'rgba(200,205,220,.4)', fontSize: 10 }}>·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <button
              onClick={onOpenReel}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 10, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'monospace', fontSize: 11, fontWeight: 700, letterSpacing: '.28em', textTransform: 'uppercase', color: '#EAE7D8', transition: 'color .2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#FF8533'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#EAE7D8'; }}
            >
              CREATIVE PORTFOLIO
              <span style={{ color: '#FF6B1A', letterSpacing: 0, fontSize: 16, fontWeight: 700 }}>↗</span>
            </button>
          </div>

          {/* Segmented orange LOADING bar */}
          <div className="flex flex-col items-center">
            <button
              onClick={recharge}
              title="Click to recharge"
              style={{ cursor: 'pointer', background: 'none', border: 'none', padding: 0, textAlign: 'center' }}
              className="group hover:scale-105 transition-transform duration-200"
            >
              <PixelBar n={bars}/>
              <div
                style={{ fontFamily: 'monospace', fontSize: 10, letterSpacing: '.22em', marginTop: 7, color: boost ? '#FF8533' : '#8A95A8', transition: 'color .3s', textShadow: boost ? '0 0 8px rgba(255,107,26,.55)' : 'none' }}
                className="group-hover:text-[#FF8533] transition-colors"
              >
                {boost ? 'READY 100%' : bars >= 9 ? 'BOOSTING!' : 'LOADING...'}
              </div>
            </button>
          </div>

        </div>{/* end right column */}
      </div>{/* end split layout */}

      {/* ── Bottom Design | Edit | Create | Brand pill ── */}
      <div style={{
        position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)',
        zIndex: 20,
        display: 'inline-flex', alignItems: 'center', gap: 4,
        borderRadius: 999,
        background: 'rgba(8,10,18,.97)', backdropFilter: 'blur(12px)',
        border: '1.5px solid rgba(255,107,26,.72)',
        padding: '7px 8px',
        boxShadow: '0 0 22px rgba(255,107,26,.18), 0 14px 38px rgba(0,0,0,.7)',
        whiteSpace: 'nowrap',
      }}>
        {MODES.map((m, idx) => {
          const on = mode === m;
          return (
            <React.Fragment key={m}>
              <button
                onClick={() => handleModeChange(m)}
                style={{
                  padding: '7px 20px', borderRadius: 999,
                  fontSize: 12, fontFamily: "'Space Grotesk',sans-serif",
                  fontWeight: on ? 700 : 500, letterSpacing: '.04em',
                  cursor: 'pointer', border: 'none', transition: 'all .2s',
                  background: on ? '#FF6B1A' : 'transparent',
                  color: on ? '#0A0B10' : 'rgba(243,236,218,.85)',
                  boxShadow: on ? '0 0 20px rgba(255,107,26,.55), inset 0 1px 0 rgba(255,255,255,.15)' : 'none',
                }}
                onMouseEnter={e => { if (!on) { e.currentTarget.style.color = '#FF8533'; e.currentTarget.style.background = 'rgba(255,107,26,.08)'; } }}
                onMouseLeave={e => { if (!on) { e.currentTarget.style.color = 'rgba(243,236,218,.85)'; e.currentTarget.style.background = 'transparent'; } }}
              >{m}</button>
              {idx < MODES.length - 1 && (
                <span style={{ color: 'rgba(255,255,255,.18)', fontSize: 12 }}>|</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

    </section>
  );
}
