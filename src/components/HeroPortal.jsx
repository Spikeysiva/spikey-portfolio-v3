import React, { useState, useRef } from 'react';
import TechText from './TechText';
import { navigate } from '../router.js';

/* ─── constants ───────────────────────────────────────── */
const MODES = ['Design', 'Edit', 'Create'];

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
   HERO PORTRAIT FRAME — static, no flip, no preserve-3d
   ─────────────────────────────────────────────────────
   Layer stack (all absolute, same containing block):
     z:1  portrait PNG  — large, slightly slanted clockwise
     z:20 tools overlay — in front of outer/lower portrait edges
   The overlay is sized to bleed outside the frame on all
   sides so the icons / paint-wave / easel overlap the outer
   edges while the face & crossed arms stay clear.
═══════════════════════════════════════════════════════ */
function PortraitFrame() {
  return (
    <div style={{
      position: 'relative',
      width:  'clamp(260px,34vw,420px)',
      height: 'clamp(320px,42vw,520px)',
      /* slight clockwise slant — static, never rotates */
      transform: 'rotate(-8deg)',
    }}>

      {/* ── Layer 1: portrait (z:1) ── */}
      <img
        src="/assets/spikey-color-portrait.png"
        alt="SPIKEY Designer Portrait — smiling, crossed arms"
        style={{
          position: 'absolute',
          bottom: '-6%', left: '50%',
          transform: 'translateX(-50%)',
          width: '110%', height: '128%',
          objectFit: 'contain', objectPosition: 'bottom center',
          userSelect: 'none',
          filter: 'drop-shadow(0 18px 36px rgba(0,0,0,.72))',
          zIndex: 1,
          pointerEvents: 'none',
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

      {/* ── Layer 2: 3D creative tools overlay (z:20) ── */}
      {/* Wider than before and shifted left so Ae/Pr sit clear of face/hair. */}
      {/* tablet + easel + paint-wave frame the lower/outer edges in front.    */}
      <img
        src="/assets/spikey-3d-props-overlay.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{
          position: 'absolute',
          top: '2%',
          left: '-11%',
          width: '122%', height: '122%',
          objectFit: 'contain',
          background: 'transparent',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 20,
          animation: 'propsFloat 6s ease-in-out infinite',
        }}
        onError={e => { e.currentTarget.style.display = 'none'; }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [mode,  setMode]  = useState(activeMode ?? 'Design');
  const [bars,  setBars]  = useState(6);
  const [boost, setBoost] = useState(false);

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
      style={{ position: 'relative', overflowX: 'clip', paddingBottom: 56 }}
    >
      {/* ── keyframes ── */}
      <style>{`
        @keyframes propsFloat {
          0%,100% { transform: translate(-50%,-50%) translateY(0px);   }
          50%      { transform: translate(-50%,-50%) translateY(-10px); }
        }
        @media (prefers-reduced-motion: reduce) {
          img[src*="spikey-3d-props-overlay"] { animation: none !important; }
        }
      `}</style>

      {/* ── Ambient orange/cobalt wash on dark canvas ── */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background:
          'radial-gradient(38% 42% at 10% 28%, rgba(255,107,26,.15) 0%, transparent 70%),' +
          'radial-gradient(34% 40% at 90% 65%, rgba(41,98,255,.13) 0%, transparent 70%),' +
          'radial-gradient(22% 24% at 52% 6%,  rgba(245,240,225,.05) 0%, transparent 68%)',
      }}/>

      {/* ── Split two-column layout ── */}
      <div
        className="relative flex flex-col lg:flex-row gap-6 items-center"
        style={{
          minHeight: 'clamp(360px,58vw,540px)',
          padding: 'clamp(8px,2vw,24px) clamp(16px,3vw,36px) 0',
          zIndex: 1,
        }}
      >

        {/* ══════════════════════════════════════════════
            LEFT — static portrait + tools overlay
        ══════════════════════════════════════════════ */}
        <div
          className="flex-1 lg:max-w-[52%] relative flex items-center justify-center"
          style={{ minHeight: 'clamp(300px,44vw,520px)' }}
        >
          <PortraitFrame />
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

          {/* Segmented orange LOADING bar */}
          <div className="flex flex-col items-center">
            <button
              onClick={recharge}
              title="Click to recharge"
              style={{ cursor:'pointer', background:'none', border:'none', padding:0, textAlign:'center' }}
              className="group hover:scale-105 transition-transform duration-200"
            >
              <PixelBar n={bars}/>
              <div
                style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.22em', marginTop:7, color:boost?'#FF8533':'#8A95A8', transition:'color .3s', textShadow:boost?'0 0 8px rgba(255,107,26,.55)':'none' }}
                className="group-hover:text-[#FF8533] transition-colors"
              >
                {boost ? 'READY 100%' : bars >= 9 ? 'BOOSTING!' : 'LOADING...'}
              </div>
            </button>
          </div>

          {/* ── "ABOUT SPIKEY" pill + "Let's Talk ↗" CTA ── */}
          <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>

            {/* Dark pill badge with diamond accents */}
            <button
              type="button"
              onClick={() => navigate('/about')}
              style={{
                display:'inline-flex', alignItems:'center', gap:7,
                background:'rgba(8,10,18,.92)',
                border:'1px solid rgba(255,255,255,.1)',
                borderRadius:999,
                padding:'9px 16px',
                cursor:'pointer',
                backdropFilter:'blur(10px)',
                transition:'border-color .2s',
              }}
              onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(255,107,26,.4)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(255,255,255,.1)'; }}
            >
              {/* Orange diamond */}
              <span style={{ display:'block', width:7, height:7, background:'#FF6B1A', transform:'rotate(45deg)', flexShrink:0, boxShadow:'0 0 6px rgba(255,107,26,.7)' }}/>
              <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.75rem', letterSpacing:'.06em', color:'rgba(245,240,225,.88)', whiteSpace:'nowrap' }}>
                ABOUT SPIKEY
              </span>
              {/* Cobalt diamond */}
              <span style={{ display:'block', width:7, height:7, background:'#2962FF', transform:'rotate(45deg)', flexShrink:0, boxShadow:'0 0 6px rgba(41,98,255,.7)' }}/>
            </button>

            {/* Orange brushed CTA */}
            <button
              type="button"
              onClick={() => navigate('/about')}
              style={{
                display:'inline-flex', alignItems:'center', gap:6,
                background:'linear-gradient(135deg,#FF6B1A 0%,#FF8533 100%)',
                border:'none', borderRadius:999,
                padding:'9px 20px',
                fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
                fontSize:'.82rem', letterSpacing:'.03em',
                color:'#080A12', cursor:'pointer',
                boxShadow:'0 0 18px rgba(255,107,26,.35)',
                transition:'box-shadow .2s, transform .15s',
                whiteSpace:'nowrap',
              }}
              onMouseEnter={e=>{ e.currentTarget.style.boxShadow='0 0 28px rgba(255,107,26,.55)'; e.currentTarget.style.transform='translateY(-1px)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.boxShadow='0 0 18px rgba(255,107,26,.35)'; e.currentTarget.style.transform='none'; }}
            >
              Let's Talk
              <span style={{ fontSize:'1rem', fontWeight:700 }}>↗</span>
            </button>

          </div>

        </div>{/* end right column */}
      </div>{/* end split layout */}

      {/* ── Bottom Design | Edit | Create | Brand pill ── */}
      <div style={{
        position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)',
        zIndex: 30,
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
                  padding:'7px 20px', borderRadius:999,
                  fontSize:12, fontFamily:"'Space Grotesk',sans-serif",
                  fontWeight:on?700:500, letterSpacing:'.04em',
                  cursor:'pointer', border:'none', transition:'all .2s',
                  background:on?'#FF6B1A':'transparent',
                  color:on?'#0A0B10':'rgba(243,236,218,.85)',
                  boxShadow:on?'0 0 20px rgba(255,107,26,.55), inset 0 1px 0 rgba(255,255,255,.15)':'none',
                }}
                onMouseEnter={e => { if (!on) { e.currentTarget.style.color='#FF8533'; e.currentTarget.style.background='rgba(255,107,26,.08)'; }}}
                onMouseLeave={e => { if (!on) { e.currentTarget.style.color='rgba(243,236,218,.85)'; e.currentTarget.style.background='transparent'; }}}
              >{m}</button>
              {idx < MODES.length - 1 && (
                <span style={{ color:'rgba(255,255,255,.18)', fontSize:12 }}>|</span>
              )}
            </React.Fragment>
          );
        })}
      </div>

    </section>
  );
}
