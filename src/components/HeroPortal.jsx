import React, { useState } from 'react';
import { HeroSculptedBacking } from './SculptedBentoFrame';

/* ─── constants ───────────────────────────────────────── */
const PORTRAIT = '/spikey-portrait.png';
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
          border: `1px solid ${i < n ? 'rgba(255,107,26,.55)' : 'rgba(255,107,26,.12)'}`,
          boxShadow: i < n ? '0 0 5px rgba(255,107,26,.4)' : 'none',
          transition: 'background .15s, box-shadow .15s',
        }} />
      ))}
    </div>
  );
}

/* ─── micro: glowing gold coin — larger hero-proportioned ─ */
function Coin({ flipped, count, onClick }) {
  return (
    <button onClick={onClick} title="Flip coin"
      style={{ background:'none', border:'none', cursor:'pointer', padding:0, textAlign:'center', display:'block' }}
      className="group hover:scale-110 transition-transform duration-300"
    >
      {/* Dark glass backing ring */}
      <div style={{
        width:92, height:92, borderRadius:'50%',
        background:'rgba(10,13,22,.85)',
        border:'2px solid rgba(255,183,3,.35)',
        boxShadow:'0 0 0 1px rgba(41,98,255,.2), 0 0 36px rgba(255,183,3,.22)',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:5,
      }}>
        {/* Coin face */}
        <div style={{
          width:'100%', height:'100%', borderRadius:'50%',
          background:'conic-gradient(from 180deg,#FFE87A,#FFB703,#E88000,#FFD54F,#FFE87A)',
          border:'2px solid rgba(255,230,100,.7)',
          boxShadow:'0 0 28px rgba(255,183,3,.7), inset 0 2px 0 rgba(255,255,255,.3)',
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:'transform .5s',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}>
          <div style={{
            width:'80%', height:'80%', borderRadius:'50%',
            background:'radial-gradient(circle at 38% 36%,#FFD54F,#E65100)',
            border:'2px solid rgba(120,53,15,.55)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'monospace', fontWeight:900, fontSize:26, color:'#78350F',
            letterSpacing:'-1px',
          }}>
            {flipped ? '₹' : 'C'}
          </div>
        </div>
      </div>
      {/* Counter */}
      <div style={{
        fontFamily:'monospace', fontSize:11, letterSpacing:'.2em',
        color:'#FFB703', marginTop:6,
        textShadow:'0 0 10px rgba(255,183,3,.5)',
      }}>
        ×{count}
      </div>
    </button>
  );
}

/* ─── micro: HUD crosshair SVG ────────────────────────── */
function Crosshair({ sz = 22, c = 'rgba(41,98,255,.4)' }) {
  return (
    <svg width={sz} height={sz} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="3.5" stroke={c} strokeWidth="1"/>
      <circle cx="11" cy="11" r="8"   stroke={c} strokeWidth=".6" strokeDasharray="2 2.5"/>
      <line x1="11" y1="0"  x2="11" y2="6"  stroke={c} strokeWidth=".9"/>
      <line x1="11" y1="16" x2="11" y2="22" stroke={c} strokeWidth=".9"/>
      <line x1="0"  y1="11" x2="6"  y2="11" stroke={c} strokeWidth=".9"/>
      <line x1="16" y1="11" x2="22" y2="11" stroke={c} strokeWidth=".9"/>
    </svg>
  );
}

/* ─── micro: 4-dot matrix ─────────────────────────────── */
function Dots({ cols=5, rows=2, c='rgba(41,98,255,.22)' }) {
  return (
    <svg width={cols*8} height={rows*8} viewBox={`0 0 ${cols*8} ${rows*8}`} aria-hidden="true">
      {Array.from({length:rows}).map((_,r)=>
        Array.from({length:cols}).map((_,cl)=>(
          <circle key={`${r}-${cl}`} cx={cl*8+4} cy={r*8+4} r="1.1" fill={c}/>
        ))
      )}
    </svg>
  );
}

/* ─── micro: dashed trace line ────────────────────────── */
function Trace({ w=60, c='rgba(41,98,255,.22)' }) {
  return (
    <svg width={w} height={2} style={{display:'block'}} aria-hidden="true">
      <line x1="0" y1="1" x2={w} y2="1" stroke={c} strokeWidth="1" strokeDasharray="4 3"/>
    </svg>
  );
}

/* ─── micro: portrait halftone vignette ───────────────── */
function Halftone() {
  return (
    <div aria-hidden="true" style={{
      position:'absolute', inset:0, borderRadius:'50%',
      background:'radial-gradient(circle,transparent 28%,rgba(10,11,20,.38) 100%)',
      mixBlendMode:'multiply', pointerEvents:'none', zIndex:2,
    }}/>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [mode,  setMode]  = useState(activeMode ?? 'Design');

  // Keep internal state in sync when parent changes it
  const handleModeChange = (m) => {
    setMode(m);
    onModeChange?.(m);
  };
  const [bars,  setBars]  = useState(6);
  const [boost, setBoost] = useState(false);   // brief "READY!" flash state
  const [tag,   setTag]   = useState(false);
  const [pulse, setPulse] = useState(false);
  const [flip,  setFlip]  = useState(false);
  const [coins, setCoins] = useState(1);

  const rechargeRef = React.useRef(null);
  const recharge = () => {
    if (rechargeRef.current) return; // prevent stacking
    setBoost(false);
    setBars(1);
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

  const coinClick = () => { setFlip(f=>!f); setCoins(c=>c+1); };

  /* ── shared hover helper ── */
  const hov = (enter, leave) => ({
    onMouseEnter: enter,
    onMouseLeave: leave,
  });

  return (
    <section id="home" style={{ position:'relative', marginTop:0, paddingTop:12 }}>

      {/* ═══════════════════════════════════════════════
          LAYER 0 — SCULPTED SVG BACKING PLATE (z:0)
          HeroSculptedBacking: exact SVG paths for orange wing,
          cobalt wing, stepped bottom lip with twin circular notches.
          Extends 3px wider on x and 2px taller on y (-inset-x-3 -inset-y-2).
      ═══════════════════════════════════════════════ */}
      <HeroSculptedBacking />

      {/* ═══════════════════════════════════════════════
          LAYER 10 — SEMI-TRANSPARENT GLASS HERO CARD
          bg-[#0E111B]/80 backdrop-blur-md border border-white/10
          Soft orange left + cobalt right radial inner glow so the
          sculpted SVG backing wings show through the glass surface.
          overflow:visible → hanging tag + pill + wordmark don't clip.
      ═══════════════════════════════════════════════ */}
      <div
        className="relative z-10 mb-[38px] rounded-[30px] border border-white/10 bg-[#0E111B]/80 backdrop-blur-md overflow-visible"
        style={{
          boxShadow: [
            /* soft orange glow bleeds in from left — backing wing shows through */
            'inset 10px 0 60px rgba(255,107,26,0.10)',
            /* soft cobalt glow bleeds in from right — backing wing shows through */
            'inset -10px 0 60px rgba(41,98,255,0.10)',
            'inset 0 1px 0 rgba(255,255,255,0.06)',
            '0 16px 56px rgba(0,0,0,0.65)',
          ].join(', '),
          padding: '24px 28px 72px',
        }}
      >
        {/* Inner radial tints — clipped */}
        <div aria-hidden="true" style={{ position:'absolute', inset:0, borderRadius:30, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 50% 70% at 0% 50%,rgba(255,107,26,.12) 0%,transparent 55%)' }}/>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 50% 70% at 100% 50%,rgba(41,98,255,.12) 0%,transparent 55%)' }}/>
        </div>

        {/* ── Vertical capsule accents ── */}
        <button onClick={recharge} title="Boost"
          className="hidden sm:block absolute cursor-pointer hover:scale-y-110 transition-transform duration-200"
          style={{
            left:11, top:'50%', transform:'translateY(-50%)',
            width:13, height:110, borderRadius:999, border:'none', zIndex:12,
            background:'linear-gradient(180deg,#FF8533 0%,#E65100 100%)',
            boxShadow:'0 0 20px rgba(255,107,26,.7),inset 0 1px 0 rgba(255,255,255,.25)',
          }}
        />
        <button onClick={coinClick} title="Collect"
          className="hidden sm:block absolute cursor-pointer hover:scale-y-110 transition-transform duration-200"
          style={{
            right:11, top:'50%', transform:'translateY(-50%)',
            width:13, height:110, borderRadius:999, border:'none', zIndex:12,
            background:'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)',
            boxShadow:'0 0 20px rgba(41,98,255,.7),inset 0 1px 0 rgba(255,255,255,.18)',
          }}
        />

        {/* ── 3-col grid ── */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:22, alignItems:'start', position:'relative', zIndex:10 }}>

          {/* LEFT: HUD + tag + pixel bar + traces */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', paddingLeft:18 }}>

            {/* Upper HUD crosshair */}
            <div style={{ opacity:.7, marginBottom:2 }}>
              <Crosshair c="rgba(255,107,26,.4)"/>
            </div>

            {/* Hanging star tag — overflows card top */}
            <div style={{ display:'flex', alignItems:'center', gap:14, marginTop:-36 }}>
              <div style={{
                width:14, height:14, borderRadius:'50%',
                border:'1.5px solid rgba(255,107,26,.55)',
                background:'rgba(10,13,22,.9)',
                marginTop:22, flexShrink:0,
              }}/>
              <button onClick={()=>setTag(t=>!t)} title="Studio Pass"
                style={{
                  position:'relative', width:46, height:70, flexShrink:0,
                  background: tag ? 'rgba(255,107,26,.12)' : 'rgba(8,10,18,.95)',
                  border:`1.5px solid ${tag ? '#FF8533' : 'rgba(255,107,26,.3)'}`,
                  borderRadius:14,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transform: tag ? 'rotate(380deg)' : 'rotate(26deg)',
                  transition:'all .55s cubic-bezier(.34,1.56,.64,1)',
                  cursor:'pointer',
                  boxShadow: tag ? '0 0 24px rgba(255,107,26,.8)' : '0 6px 18px rgba(0,0,0,.5)',
                }}
              >
                <span style={{
                  position:'absolute', top:-22, left:'50%', transform:'translateX(-50%)',
                  width:14, height:32, border:'3px solid rgba(243,236,218,.7)',
                  borderRadius:'50%', pointerEvents:'none',
                }}/>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6B1A"
                  style={{ filter: tag ? 'drop-shadow(0 0 6px rgba(255,107,26,.9))' : 'none', transition:'filter .3s' }}>
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"/>
                </svg>
              </button>
            </div>

            {/* Pixel LOADING bar */}
            <button onClick={recharge} title="Click to recharge"
              style={{ marginTop:22, cursor:'pointer', background:'none', border:'none', padding:0 }}
              className="group hover:scale-105 transition-transform duration-200"
            >
              <PixelBar n={bars}/>
              <div
                style={{
                  fontFamily:'monospace', fontSize:10, letterSpacing:'.22em',
                  marginTop:7,
                  color: boost ? '#FF8533' : '#8A95A8',
                  transition: 'color .3s',
                  textShadow: boost ? '0 0 8px rgba(255,107,26,.55)' : 'none',
                }}
                className="group-hover:text-[#FF8533] transition-colors"
              >
                {boost ? 'READY 100%' : bars >= 9 ? 'BOOSTING!' : 'LOADING...'}
              </div>
            </button>

            {/* Lower HUD: dot matrix + guide lines */}
            <div style={{ marginTop:18, display:'flex', flexDirection:'column', gap:6, opacity:.4 }}>
              <Dots/>
              <svg width="44" height="14" viewBox="0 0 44 14" fill="none" aria-hidden="true">
                <line x1="0" y1="2"  x2="40" y2="2"  stroke="rgba(41,98,255,.3)" strokeWidth=".8"/>
                <line x1="0" y1="7"  x2="30" y2="7"  stroke="rgba(41,98,255,.3)" strokeWidth=".8"/>
                <line x1="0" y1="12" x2="22" y2="12" stroke="rgba(41,98,255,.3)" strokeWidth=".8"/>
              </svg>
            </div>
          </div>

          {/* CENTER: Portrait + wordmark */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:6 }}>
            <div style={{ position:'relative' }}>

              {/* Portrait circle */}
              <button
                onClick={() => { setPulse(true); setTimeout(()=>setPulse(false),500); }}
                title="Hi, I'm Spikey!"
                style={{
                  position:'relative', width:252, height:252,
                  borderRadius:'50%', border:'5px solid rgba(10,13,22,.98)',
                  overflow:'hidden', cursor:'pointer', flexShrink:0,
                  display:'flex', alignItems:'flex-end', justifyContent:'center',
                  background:'radial-gradient(circle at 50% 42%,#1e2848 0%,rgba(41,98,255,.18) 55%,#080c18 100%)',
                  boxShadow:'0 0 0 3px #FF6B1A,0 0 0 5px rgba(255,107,26,.25),0 0 46px rgba(255,107,26,.32),0 22px 54px rgba(0,0,0,.8)',
                  transform: pulse ? 'scale(1.05) rotate(1.5deg)' : 'scale(1)',
                  transition:'transform .3s cubic-bezier(.34,1.56,.64,1)',
                }}
              >
                <Halftone/>
                <img src={PORTRAIT} alt="Spikey Siva"
                  style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition:'top', userSelect:'none', zIndex:1 }}
                  draggable={false}
                />
              </button>
              {/* Orange burst lines — OUTSIDE portrait button so overflow:hidden doesn't clip them */}
              <svg
                aria-hidden="true"
                style={{ position:'absolute', top:-5, right:-36, width:54, height:54, overflow:'visible', zIndex:20, pointerEvents:'none' }}
                viewBox="0 0 50 50" fill="none"
              >
                <line x1="6"  y1="14" x2="22" y2="4"  stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round"/>
                <line x1="12" y1="24" x2="38" y2="17" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round"/>
                <line x1="14" y1="35" x2="34" y2="40" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round"/>
              </svg>

              {/* Alex Brush flowing orange script wordmark
                  — solid fill only, zero stroke/outline, soft drop-shadow */}
              <div
                aria-label="Spikey® wordmark"
                style={{
                  position: 'absolute',
                  bottom: '-1.5rem',
                  left: '50%',
                  transform: 'translateX(-50%) rotate(-5deg)',
                  zIndex: 30,
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  /* soft dark shadow so orange reads against portrait AND dark bg */
                  filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.75))',
                  /* explicit no-stroke on the container */
                  WebkitTextStroke: 0,
                  textStroke: 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Alex Brush', cursive",
                    fontWeight: 400,
                    /* 5rem min → 6.5rem desktop — large enough for S-loop to cross portrait lower edge */
                    fontSize: 'clamp(5rem, 9vw, 6.5rem)',
                    color: '#FF6B1A',
                    lineHeight: 1,
                    display: 'inline-block',
                    /* zero out any inherited stroke/outline */
                    WebkitTextStroke: '0px transparent',
                    textShadow: 'none',
                  }}
                >Spikey</span>{/* ® — crisp, clean, slightly smaller, light color, tight to y */}<sup
                  style={{
                    fontFamily: 'sans-serif',
                    fontWeight: 400,
                    fontSize: '1rem',
                    color: 'rgba(235,232,220,0.9)',
                    marginLeft: 3,
                    verticalAlign: 'top',
                    lineHeight: 1,
                    WebkitTextStroke: 0,
                    textShadow: 'none',
                  }}
                >®</sup>
              </div>
            </div>
          </div>

          {/* RIGHT: HUD + coin */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', paddingRight:18, paddingTop:8 }}>

            {/* Upper HUD: 4 dots + crosshair */}
            <div style={{ display:'flex', alignItems:'center', gap:8, opacity:.7, marginBottom:10 }}>
              <Dots cols={3} rows={2} c="rgba(255,107,26,.35)"/>
              <Crosshair c="rgba(41,98,255,.5)"/>
            </div>

            {/* Gold coin badge */}
            <Coin flipped={flip} count={coins} onClick={coinClick}/>

            {/* Lower HUD traces */}
            <div style={{ marginTop:20, display:'flex', flexDirection:'column', gap:7, alignItems:'flex-end', opacity:.38 }}>
              <Trace w={60} c="rgba(255,107,26,.22)"/>
              <Trace w={42} c="rgba(41,98,255,.18)"/>
            </div>
          </div>
        </div>

        {/* ── Services + CTA ── */}
        <div style={{ position:'relative', zIndex:10, textAlign:'center', marginTop:88 }}>
          <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:'4px 6px', padding:'0 14px' }}>
            {SERVICES.map((s,i) => (
              <React.Fragment key={s}>
                <span
                  role="button"
                  tabIndex={0}
                  style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.05em', color:'#8A95A8', textTransform:'uppercase', cursor:'pointer', transition:'color .18s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#FF8533'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#8A95A8'; }}
                >
                  {s}
                </span>
                {i < SERVICES.length-1 && <span aria-hidden="true" style={{ color:'rgba(41,98,255,.4)', fontSize:10 }}>•</span>}
              </React.Fragment>
            ))}
          </div>
          <button onClick={onOpenReel}
            style={{
              display:'inline-flex', alignItems:'center', gap:8,
              marginTop:12, background:'none', border:'none', cursor:'pointer',
              fontFamily:'monospace', fontSize:11, letterSpacing:'.32em',
              textTransform:'uppercase', color:'#EAE7D8', transition:'color .2s',
            }}
            onMouseEnter={e=>{e.currentTarget.style.color='#FF8533';}}
            onMouseLeave={e=>{e.currentTarget.style.color='#EAE7D8';}}
          >
            CREATIVE PORTFOLIO
            <span style={{ color:'#FF6B1A', letterSpacing:0, fontSize:14 }}>↗</span>
          </button>
        </div>

        {/* ── Bottom interactive mode pill ── */}
        <div style={{
          position:'absolute', bottom:-24, left:'50%', transform:'translateX(-50%)',
          zIndex:20, display:'inline-flex', alignItems:'center', gap:4,
          borderRadius:999,
          background:'rgba(8,10,18,.97)',
          backdropFilter:'blur(12px)',
          border:'1.5px solid rgba(255,107,26,.72)',
          padding:'7px 8px',
          boxShadow:'0 0 22px rgba(255,107,26,.18),0 14px 38px rgba(0,0,0,.7)',
          whiteSpace:'nowrap',
        }}>
          {MODES.map((m, idx) => {
            const on = mode === m;
            return (
              <React.Fragment key={m}>
                <button onClick={()=>handleModeChange(m)}
                  style={{
                    padding:'7px 20px', borderRadius:999,
                    fontSize:12, fontFamily:"'Space Grotesk',sans-serif",
                    fontWeight: on ? 700 : 500, letterSpacing:'.04em',
                    cursor:'pointer', border:'none', transition:'all .2s',
                    background: on ? '#FF6B1A' : 'transparent',
                    color: on ? '#0A0B10' : 'rgba(243,236,218,.85)',
                    boxShadow: on ? '0 0 20px rgba(255,107,26,.55),inset 0 1px 0 rgba(255,255,255,.15)' : 'none',
                  }}
                  onMouseEnter={e=>{if(!on){e.currentTarget.style.color='#FF8533';e.currentTarget.style.background='rgba(255,107,26,.08)';}}}
                  onMouseLeave={e=>{if(!on){e.currentTarget.style.color='rgba(243,236,218,.85)';e.currentTarget.style.background='transparent';}}}
                >{m}</button>
                {idx < MODES.length-1 && <span style={{ color:'rgba(255,255,255,.18)', fontSize:12 }}>|</span>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
      {/* end glass card */}
    </section>
  );
}
