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
          background: i < n ? 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 100%)' : 'rgba(255,107,26,.1)',
          border:`1px solid ${i < n ? 'rgba(255,107,26,.55)' : 'rgba(255,107,26,.12)'}`,
          boxShadow: i < n ? '0 0 5px rgba(255,107,26,.4)' : 'none',
          transition:'background .15s, box-shadow .15s',
        }}/>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STATIC 3D PROPS LAYER — fixed positions, NO orbit ring,
   NO orbital motion. Subtle parallax driven by card tilt.
   Upper cluster: Ps, Ae, CorelDRAW balloon (left) —
                   Pr, Ai, DaVinci aperture (right)
   Lower edge:   pen tablet, easel, swatch fan, paint sweep
═══════════════════════════════════════════════════════ */

/* Interactive software tile — hover scale / click glow */
function ToolTile({ abbr, name, ac, x, y, sz = 48, tiltDeg = 0, delay = 0 }) {
  const [on, setOn]     = useState(false);
  const [hov, setHov]   = useState(false);
  const lit = on || hov;
  return (
    <button
      type="button"
      onClick={() => setOn(a => !a)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={name}
      aria-pressed={on}
      className="hero-prop"
      style={{
        position:'absolute', left:`${x}%`, top:`${y}%`,
        transform:`translate(-50%,-50%) rotate(${tiltDeg}deg)`,
        zIndex:20, background:'none', border:'none', cursor:'pointer', padding:0,
        display:'flex', flexDirection:'column', alignItems:'center', gap:5,
        animationDelay:`${delay}s`,
        pointerEvents:'auto',
      }}
    >
      <div style={{
        width:`clamp(${sz*0.72}px, ${sz*0.11}vw, ${sz}px)`,
        aspectRatio:'1/1', borderRadius:'30%',
        background: lit
          ? `linear-gradient(145deg, ${ac}30, rgba(14,17,27,.96))`
          : 'rgba(14,17,27,0.82)',
        border:`1.5px solid ${lit ? ac : 'rgba(245,240,225,0.16)'}`,
        boxShadow: on
          ? `0 0 0 3px ${ac}66, 0 0 26px ${ac}88`
          : hov
          ? `0 0 0 2px ${ac}55, 0 0 16px ${ac}55`
          : '0 6px 18px rgba(0,0,0,.55)',
        display:'flex', alignItems:'center', justifyContent:'center',
        transition:'all .25s cubic-bezier(.34,1.56,.64,1)',
        backdropFilter:'blur(10px)',
        transform: on ? 'rotate(-6deg) scale(1.06)' : hov ? 'scale(1.14)' : 'scale(1)',
      }}>
        <span style={{
          fontFamily:"'Space Grotesk',sans-serif", fontWeight:900,
          fontStyle:'italic', letterSpacing:'-.3px',
          fontSize:`clamp(${sz*0.24}px, ${sz*0.037}vw, ${sz*0.33}px)`,
          color: lit ? ac : 'rgba(245,240,225,.72)',
          transition:'color .2s',
        }}>{abbr}</span>
      </div>
      {lit && (
        <div style={{
          background:'rgba(10,12,20,.96)', backdropFilter:'blur(8px)',
          border:`1px solid ${ac}55`, borderRadius:8, padding:'3px 8px',
          fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
          fontSize:'.6rem', letterSpacing:'.05em', textTransform:'uppercase',
          color:ac, whiteSpace:'nowrap', boxShadow:`0 0 10px ${ac}44`,
        }}>{name}</div>
      )}
    </button>
  );
}

/* CorelDRAW — green hot-air balloon, gentle hover lift */
function CorelBalloon({ x, y, s = 1, delay = 0 }) {
  const [hov, setHov] = useState(false);
  return (
    <button type="button" aria-label="CorelDRAW"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="hero-prop"
      style={{
        position:'absolute', left:`${x}%`, top:`${y}%`,
        transform:`translate(-50%,-50%) scale(${hov ? s*1.12 : s})`,
        zIndex:15, background:'none', border:'none', padding:0, cursor:'pointer',
        transition:'transform .25s cubic-bezier(.34,1.56,.64,1)',
        filter: hov ? 'drop-shadow(0 0 14px rgba(68,221,68,.6))' : 'drop-shadow(0 8px 16px rgba(0,0,0,.5))',
        animationDelay:`${delay}s`, pointerEvents:'auto',
      }}
    >
      <svg width="60" height="78" viewBox="0 0 60 78" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="balloonG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7CFF7C"/>
            <stop offset=".55" stopColor="#44DD44"/>
            <stop offset="1" stopColor="#1F8B3A"/>
          </linearGradient>
        </defs>
        <path d="M30 2c14 0 24 11 24 25 0 9-5 16-11 21l-3 4h-20l-3-4C11 43 6 36 6 27 6 13 16 2 30 2z" fill="url(#balloonG)"/>
        <path d="M30 2v50" stroke="rgba(255,255,255,.25)" strokeWidth="1"/>
        <path d="M18 6c6 8 6 34 4 46M42 6c-6 8-6 34-4 46" stroke="rgba(20,40,20,.35)" strokeWidth="1.2" fill="none"/>
        <rect x="24" y="56" width="12" height="9" rx="2" fill="#2A6B2A" stroke="#7CFF7C" strokeWidth=".8"/>
        <line x1="24" y1="56" x2="21" y2="52" stroke="#7CFF7C" strokeWidth=".9"/>
        <line x1="36" y1="56" x2="39" y2="52" stroke="#7CFF7C" strokeWidth=".9"/>
        <line x1="30" y1="65" x2="30" y2="72" stroke="#7CFF7C" strokeWidth="1" strokeDasharray="2 2"/>
      </svg>
    </button>
  );
}

/* DaVinci Resolve — colour aperture wheel */
function DaVinciAperture({ x, y, s = 1, delay = 0 }) {
  const C = ['#FF3B3B','#FF9900','#FFE600','#4BDE80','#3BAAFF','#9B5CFF','#FF3B8F'];
  const [hov, setHov] = useState(false);
  return (
    <button type="button" aria-label="DaVinci Resolve"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="hero-prop"
      style={{
        position:'absolute', left:`${x}%`, top:`${y}%`,
        transform:`translate(-50%,-50%) scale(${hov ? s*1.14 : s})`,
        zIndex:15, background:'none', border:'none', padding:0, cursor:'pointer',
        transition:'transform .25s cubic-bezier(.34,1.56,.64,1)',
        filter: hov ? 'drop-shadow(0 0 16px rgba(170,102,255,.65))' : 'drop-shadow(0 8px 16px rgba(0,0,0,.5))',
        animationDelay:`${delay}s`, pointerEvents:'auto',
      }}
    >
      <svg width="54" height="54" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        {C.map((c,i)=>{
          const a0=(i*360/C.length-90)*Math.PI/180, a1=a0+2*Math.PI/C.length;
          const r=9,cx=11,cy=11;
          const x1=cx+r*Math.cos(a0),y1=cy+r*Math.sin(a0),x2=cx+r*Math.cos(a1),y2=cy+r*Math.sin(a1);
          return <path key={i} d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`} fill={c} opacity=".9"/>;
        })}
        <circle cx="11" cy="11" r="4" fill="#141720"/>
        <circle cx="11" cy="11" r="1.6" fill="rgba(255,255,255,.75)"/>
      </svg>
    </button>
  );
}

/* ── decorative lower-edge props (pointer-events:none) ── */

/* 3D pen tablet with stylus */
function PenTabletProp({ x, y, s = 1, tiltDeg = -10, delay = 0 }) {
  return (
    <div className="hero-prop" style={{
      position:'absolute', left:`${x}%`, top:`${y}%`,
      transform:`translate(-50%,-50%) rotate(${tiltDeg}deg) scale(${s})`,
      zIndex:12, pointerEvents:'none', animationDelay:`${delay}s`,
      filter:'drop-shadow(0 10px 18px rgba(0,0,0,.55))',
    }}>
      <svg width="120" height="84" viewBox="0 0 120 84" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="tabBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2B3242"/>
            <stop offset="1" stopColor="#141720"/>
          </linearGradient>
          <linearGradient id="tabScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2962FF" stopOpacity=".28"/>
            <stop offset="1" stopColor="#FF6B1A" stopOpacity=".28"/>
          </linearGradient>
        </defs>
        <rect x="6" y="8" width="108" height="66" rx="10" fill="url(#tabBody)" stroke="rgba(245,240,225,.18)" strokeWidth="1.5"/>
        <rect x="16" y="16" width="76" height="50" rx="5" fill="url(#tabScreen)" stroke="rgba(245,240,225,.1)"/>
        <circle cx="101" cy="41" r="7" fill="#1B2030" stroke="#FF6B1A" strokeWidth="1.4"/>
        <circle cx="101" cy="41" r="2.4" fill="#FF6B1A"/>
        {/* stylus resting on top */}
        <g transform="rotate(-24 60 6)">
          <rect x="22" y="2" width="62" height="7" rx="3.5" fill="#F5F0E1"/>
          <rect x="80" y="3.2" width="9" height="4.6" rx="1.6" fill="#FF6B1A"/>
          <rect x="19" y="2" width="6" height="7" rx="2" fill="#2962FF"/>
        </g>
      </svg>
    </div>
  );
}

/* Artist easel with small canvas */
function EaselProp({ x, y, s = 1, tiltDeg = 8, delay = 0 }) {
  return (
    <div className="hero-prop" style={{
      position:'absolute', left:`${x}%`, top:`${y}%`,
      transform:`translate(-50%,-50%) rotate(${tiltDeg}deg) scale(${s})`,
      zIndex:12, pointerEvents:'none', animationDelay:`${delay}s`,
      filter:'drop-shadow(0 10px 18px rgba(0,0,0,.55))',
    }}>
      <svg width="86" height="112" viewBox="0 0 86 112" fill="none" aria-hidden="true">
        {/* canvas with orange-to-cobalt gradient art */}
        <defs>
          <linearGradient id="easelArt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF6B1A"/>
            <stop offset=".5" stopColor="#FFB35C" stopOpacity=".8"/>
            <stop offset="1" stopColor="#2962FF"/>
          </linearGradient>
        </defs>
        <rect x="20" y="14" width="46" height="44" rx="2" fill="#F5F0E1" stroke="rgba(20,23,32,.4)" strokeWidth="1.5"/>
        <path d="M23 46 L34 34 L42 41 L50 30 L63 44 L63 55 L23 55 Z" fill="url(#easelArt)"/>
        <circle cx="55" cy="26" r="4" fill="#FF6B1A"/>
        {/* easel legs */}
        <path d="M43 60 L30 106 M43 60 L56 106 M43 60 L43 100" stroke="#8A6A45" strokeWidth="4" strokeLinecap="round"/>
        <rect x="30" y="62" width="26" height="5" rx="2.5" fill="#8A6A45"/>
      </svg>
    </div>
  );
}

/* Color swatch fan */
function SwatchFanProp({ x, y, s = 1, tiltDeg = -6, delay = 0 }) {
  const colors = ['#FF6B1A','#FFB35C','#F5F0E1','#7FB0FF','#2962FF','#9B5CFF'];
  return (
    <div className="hero-prop" style={{
      position:'absolute', left:`${x}%`, top:`${y}%`,
      transform:`translate(-50%,-50%) rotate(${tiltDeg}deg) scale(${s})`,
      zIndex:12, pointerEvents:'none', animationDelay:`${delay}s`,
      filter:'drop-shadow(0 10px 18px rgba(0,0,0,.55))',
    }}>
      <svg width="104" height="66" viewBox="0 0 104 66" fill="none" aria-hidden="true">
        {colors.map((c, i) => {
          const a = -34 + i * 13.5;
          return (
            <g key={i} transform={`rotate(${a} 52 60)`}>
              <rect x="47" y="10" width="10" height="50" rx="3" fill={c}
                stroke="rgba(20,23,32,.45)" strokeWidth="1"/>
              <circle cx="52" cy="16" r="1.6" fill="rgba(20,23,32,.4)"/>
            </g>
          );
        })}
        <circle cx="52" cy="60" r="5.5" fill="#141720" stroke="#F5F0E1" strokeWidth="1.5"/>
      </svg>
    </div>
  );
}

/* Flowing orange→cobalt paint sweep along the lower edge */
function PaintSweep() {
  return (
    <svg aria-hidden="true"
      viewBox="0 0 900 170" preserveAspectRatio="none"
      style={{
        position:'absolute', left:'-4%', right:'-4%', bottom:'-6px',
        width:'108%', height:'clamp(90px,14vw,150px)',
        zIndex:2, pointerEvents:'none', opacity:.85,
      }}
    >
      <defs>
        <linearGradient id="sweepG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0"   stopColor="#FF6B1A" stopOpacity="0"/>
          <stop offset=".18" stopColor="#FF6B1A" stopOpacity=".85"/>
          <stop offset=".5"  stopColor="#FFB35C" stopOpacity=".55"/>
          <stop offset=".8"  stopColor="#2962FF" stopOpacity=".8"/>
          <stop offset="1"   stopColor="#2962FF" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="sweepG2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0"   stopColor="#FF6B1A" stopOpacity="0"/>
          <stop offset=".3"  stopColor="#FF6B1A" stopOpacity=".3"/>
          <stop offset=".7"  stopColor="#9B5CFF" stopOpacity=".3"/>
          <stop offset="1"   stopColor="#2962FF" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d="M0 108 C 140 68, 260 128, 400 96 C 540 64, 660 118, 780 84 C 850 64, 900 72, 900 72 L 900 170 L 0 170 Z" fill="url(#sweepG2)" opacity=".35"/>
      <path d="M0 128 C 150 92, 290 148, 430 112 C 570 76, 690 132, 900 88 L 900 170 L 0 170 Z" fill="url(#sweepG)"/>
    </svg>
  );
}

/* Assembled static props layer — fixed spots, idle bob only */
function StaticPropsLayer({ propsRef }) {
  return (
    <div ref={propsRef} style={{
      position:'absolute', inset:0, pointerEvents:'none',
      willChange:'transform',
    }}>
      <style>{`
        .hero-prop { animation: heroPropBob 5s ease-in-out infinite; }
        @keyframes heroPropBob {
          0%,100% { margin-top: 0px; }
          50%     { margin-top: -6px; }
        }
        @media (prefers-reduced-motion: reduce) { .hero-prop { animation: none; } }
      `}</style>

      {/* ── upper-left cluster ── */}
      <ToolTile abbr="Ps" name="Photoshop"      ac="#31A8FF" x={14} y={16} sz={52} tiltDeg={-7} delay={0}/>
      <ToolTile abbr="Ae" name="After Effects"  ac="#9999FF" x={26} y={34} sz={44} tiltDeg={6}  delay={.6}/>
      <CorelBalloon  x={7}  y={47} s={1} delay={1.2}/>

      {/* ── upper-right cluster ── */}
      <ToolTile abbr="Pr" name="Premiere Pro"   ac="#FF6B1A" x={80} y={12} sz={52} tiltDeg={8}  delay={.4}/>
      <ToolTile abbr="Ai" name="Illustrator"    ac="#FF9A00" x={90} y={30} sz={46} tiltDeg={-5} delay={.9}/>
      <DaVinciAperture x={92} y={48} s={1} delay={1.5}/>

      {/* ── lower edge framing ── */}
      <PenTabletProp  x={16} y={82} s={1}   tiltDeg={-10} delay={.3}/>
      <EaselProp      x={82} y={84} s={.95}  tiltDeg={8}  delay={.8}/>
      <SwatchFanProp  x={66} y={90} s={.9}  tiltDeg={-6} delay={1.1}/>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FLIP CARD FRONT — two-PNG layer 3D composition
   Layer 1: cream base card
   Layer 2: /assets/spikey-color-portrait.png   (z:35px)
   Layer 3: /assets/spikey-3d-props-overlay.png (z:75px)
═══════════════════════════════════════════════════════ */
function FlipCardFront() {
  return (
    <div style={{
      position:'absolute', inset:0,
      backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
      borderRadius:24,
      background:'#F5F0E1',
      boxShadow:'0 25px 60px rgba(0,0,0,0.65)',
      overflow:'visible',
      transformStyle:'preserve-3d',
    }}>
      <style>{`
        @keyframes propsFloat {
          0%,100% { transform: translateZ(75px) translateY(0px); }
          50%      { transform: translateZ(75px) translateY(-4px); }
        }
      `}</style>

      {/* Layer 1 — base cream surface with soft inner highlight */}
      <div style={{
        position:'absolute', inset:0, borderRadius:24,
        background:'linear-gradient(160deg,#F9F5EC 0%,#EDE8D8 100%)',
        boxShadow:'inset 0 2px 12px rgba(0,0,0,.07)',
        zIndex:1,
      }}/>

      {/* Layer 2 — full-colour transparent portrait (translateZ:35px) */}
      <img
        src="/assets/spikey-color-portrait.png"
        alt="SPIKEY Designer Portrait"
        style={{
          position:'absolute',
          bottom:'-5%', left:'50%',
          transform:'translateX(-50%) translateZ(35px)',
          width:'90%', height:'110%',
          objectFit:'contain', objectPosition:'bottom center',
          display:'block', userSelect:'none',
          filter:'drop-shadow(0 14px 28px rgba(0,0,0,.55))',
          zIndex:3, pointerEvents:'none',
        }}
        draggable={false}
        onError={e => {
          /* Fallback: regular portrait if cutout not yet uploaded */
          e.currentTarget.src = '/spikey-portrait.png';
          e.currentTarget.style.objectFit = 'cover';
          e.currentTarget.style.objectPosition = 'top center';
          e.currentTarget.style.height = '100%';
          e.currentTarget.style.bottom = '0';
        }}
      />

      {/* Layer 3 — 3D props & software badges overlay (translateZ:75px) */}
      <img
        src="/assets/spikey-3d-props-overlay.png"
        alt="3D Creative Tools Overlay"
        style={{
          position:'absolute',
          inset:'-20% -18%',
          width:'136%', height:'140%',
          objectFit:'contain',
          display:'block', userSelect:'none',
          animation:'propsFloat 4s ease-in-out infinite',
          zIndex:5, pointerEvents:'none',
        }}
        draggable={false}
        onError={e => {
          /* Overlay not yet uploaded — hide gracefully */
          e.currentTarget.style.display = 'none';
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [mode,        setMode]        = useState(activeMode ?? 'Design');
  const [bars,        setBars]        = useState(6);
  const [boost,       setBoost]       = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);

  /* Mouse-tilt for the front card + subtle parallax for props */
  const tiltRef   = useRef({ rx:0, ry:0 });
  const tiltDiv   = useRef(null);
  const propsDiv  = useRef(null);
  const tiltRaf   = useRef(null);
  const flipTimer = useRef(null);

  const applyTilt = () => {
    const { rx, ry } = tiltRef.current;
    if (tiltDiv.current) {
      tiltDiv.current.style.transform =
        `rotate(-8deg) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
    /* props drift opposite, fraction of the tilt → depth parallax */
    if (propsDiv.current) {
      propsDiv.current.style.transform =
        `translate(${(ry * -1.4).toFixed(2)}px, ${(rx * 1.4).toFixed(2)}px)`;
    }
  };

  const handleTiltMove = (e) => {
    if (cardFlipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx   = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
    const ny   = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
    const target = { rx: -ny * 8, ry: nx * 8 };
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      tiltRef.current.rx = lerp(tiltRef.current.rx, target.rx, 0.12);
      tiltRef.current.ry = lerp(tiltRef.current.ry, target.ry, 0.12);
      applyTilt();
      const dr = Math.abs(tiltRef.current.rx - target.rx) + Math.abs(tiltRef.current.ry - target.ry);
      if (dr > 0.05) tiltRaf.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(tiltRaf.current);
    tiltRaf.current = requestAnimationFrame(tick);
  };

  const handleTiltLeave = () => {
    if (cardFlipped) return;
    const reset = () => {
      tiltRef.current.rx *= 0.85; tiltRef.current.ry *= 0.85;
      applyTilt();
      if (Math.abs(tiltRef.current.rx) + Math.abs(tiltRef.current.ry) > 0.05) {
        tiltRaf.current = requestAnimationFrame(reset);
      }
    };
    cancelAnimationFrame(tiltRaf.current);
    tiltRaf.current = requestAnimationFrame(reset);
  };

  /* Flip both directions with the full .7s easing */
  const handleFlip = () => {
    cancelAnimationFrame(tiltRaf.current);
    clearTimeout(flipTimer.current);
    const el = tiltDiv.current;
    if (el) {
      tiltRef.current = { rx:0, ry:0 };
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
        clearInterval(rechargeRef.current); rechargeRef.current = null;
        setBoost(true);
        setTimeout(() => { setBoost(false); setBars(6); }, 900);
      }
    }, 85);
  };

  return (
    <section
      id="home"
      style={{ position:'relative', overflowX:'clip', paddingBottom:48 }}
    >
      {/* ── ambient canvas lighting — orange / cobalt wash on #141720 ── */}
      <div aria-hidden="true" style={{
        position:'absolute', inset:0, zIndex:0, pointerEvents:'none',
        background:
          'radial-gradient(38% 42% at 12% 30%, rgba(255,107,26,.14) 0%, transparent 70%),' +
          'radial-gradient(34% 40% at 88% 62%, rgba(41,98,255,.13) 0%, transparent 70%),' +
          'radial-gradient(24% 26% at 55% 8%,  rgba(245,240,225,.05) 0%, transparent 70%)',
      }}/>

      {/* ── Split two-column layout ── */}
      <div
        className="relative flex flex-col lg:flex-row gap-6"
        style={{ minHeight:'clamp(360px,60vw,520px)', padding:'clamp(8px,2vw,24px) clamp(16px,3vw,36px) 0', zIndex:1 }}
      >

        {/* ── LEFT: static 3D props + slanted flip card ── */}
        <div
          className="flex-1 lg:max-w-[52%] relative flex items-center justify-center"
          style={{ minHeight:'clamp(300px,45vw,500px)' }}
          onMouseMove={handleTiltMove}
          onMouseLeave={handleTiltLeave}
        >
          <div style={{ position:'relative', width:'clamp(300px,42vw,480px)', height:'clamp(340px,50vw,540px)' }}>

            {/* Static props — no orbit, no track lines */}
            <StaticPropsLayer propsRef={propsDiv}/>

            {/* Paint sweep along lower edge */}
            <PaintSweep/>

            {/* ── Slightly slanted flip card, centered ── */}
            <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', perspective:'1200px', zIndex:10 }}>
              <div
                ref={tiltDiv}
                onClick={handleFlip}
                role="button" tabIndex={0}
                aria-label={cardFlipped ? 'Click to see portrait' : 'Click to see About Me'}
                onKeyDown={e => { if (e.key==='Enter'||e.key===' ') handleFlip(); }}
                style={{
                  position:'relative',
                  width:'clamp(190px,24vw,270px)', aspectRatio:'3/4',
                  cursor:'pointer', transformStyle:'preserve-3d',
                  transform:`rotate(-8deg) rotateY(${cardFlipped ? '180deg' : '0deg'})`,
                  transition:'none',
                }}
              >
                {/* Front — layered 3D portrait composition */}
                <FlipCardFront />

                {/* Back — About Me */}
                <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden', transform:'rotateY(180deg)', borderRadius:24, background:'#F5F0E1', boxShadow:'0 32px 80px rgba(0,0,0,.55)', padding:'clamp(16px,2.5vw,24px)', display:'flex', flexDirection:'column', justifyContent:'space-between', overflow:'hidden' }}>
                  <div style={{ height:4, background:'linear-gradient(90deg,#FF6B1A,#2962FF)', borderRadius:2, marginBottom:12 }}/>
                  <div style={{ marginBottom:8 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:3 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="10" r="4" stroke="#FF6B1A" strokeWidth="2"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round"/></svg>
                      <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(.9rem,2vw,1.1rem)', color:'#141720' }}>ABOUT ME</span>
                    </div>
                    <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.62rem', letterSpacing:'.14em', textTransform:'uppercase', color:'#FF6B1A' }}>CREATIVE DESIGNER &amp; DEVELOPER</div>
                  </div>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:500, fontSize:'clamp(.68rem,1.2vw,.8rem)', lineHeight:1.6, color:'rgba(20,23,32,.8)', flex:1 }}>
                    Hi, I'm Spikey. I create visual identities, animations, and digital experiences. Specialised in branding, video editing, and motion design.
                  </p>
                  <div style={{ height:1, background:'rgba(20,23,32,.12)', margin:'8px 0' }}/>
                  <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                    {[['ROLE','Creative Director'],['BASED','Chennai, India'],['EXPERTISE','Brand · Motion · 3D']].map(([l,v]) => (
                      <div key={l} style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <span style={{ fontFamily:'monospace', fontSize:'.55rem', letterSpacing:'.1em', color:'rgba(20,23,32,.4)', textTransform:'uppercase', width:46, flexShrink:0 }}>{l}</span>
                        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.68rem', color:'#141720' }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ height:4, background:'linear-gradient(90deg,#2962FF,#FF6B1A)', borderRadius:2, marginTop:12 }}/>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="flex-1 lg:max-w-[52%] flex flex-col justify-between gap-4 py-2">

          {/* TechText SPIKEY */}
          <div className="w-full relative" style={{ height:'clamp(120px,18vw,260px)', overflowX:'clip', flexShrink:0 }}>
            <TechText
              text="SPIKEY" color="#F5F0E1" accentColor="#FF6B1A"
              reveal="letter" selection={true} labels={true} specks={15}
              clickKick={true} draggable={true} bounce={0.4} sweep={true}
              fontSize={150} fontWeight={700} align="center" softness={0.7}
              reach={200} speed={1} strokeWidth={1.5} lineStyle="dashed"
              dashLength={4} dashGap={2} intro="none" guides={false}
            />
          </div>

          {/* 12 services + CTA */}
          <div className="flex flex-col items-center text-center">
            <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:'3px 5px', padding:'0 8px' }}>
              {SERVICES.map((s,i) => (
                <React.Fragment key={s}>
                  <span role="button" tabIndex={0}
                    style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.08em', color:'rgba(200,205,220,.75)', textTransform:'uppercase', cursor:'pointer', transition:'color .18s' }}
                    onMouseEnter={e=>{ e.currentTarget.style.color='#FF8533'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.color='rgba(200,205,220,.75)'; }}
                  >{s}</span>
                  {i<SERVICES.length-1 && <span aria-hidden="true" style={{ color:'rgba(200,205,220,.4)', fontSize:10 }}>·</span>}
                </React.Fragment>
              ))}
            </div>
            <button onClick={onOpenReel}
              style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:10, background:'none', border:'none', cursor:'pointer', fontFamily:'monospace', fontSize:11, fontWeight:700, letterSpacing:'.28em', textTransform:'uppercase', color:'#EAE7D8', transition:'color .2s' }}
              onMouseEnter={e=>{e.currentTarget.style.color='#FF8533';}}
              onMouseLeave={e=>{e.currentTarget.style.color='#EAE7D8';}}
            >
              CREATIVE PORTFOLIO
              <span style={{ color:'#FF6B1A', letterSpacing:0, fontSize:16, fontWeight:700 }}>↗</span>
            </button>
          </div>

          {/* LOADING bar */}
          <div className="flex flex-col items-center">
            <button onClick={recharge} title="Click to recharge"
              style={{ cursor:'pointer', background:'none', border:'none', padding:0, textAlign:'center' }}
              className="group hover:scale-105 transition-transform duration-200"
            >
              <PixelBar n={bars}/>
              <div style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.22em', marginTop:7, color:boost?'#FF8533':'#8A95A8', transition:'color .3s', textShadow:boost?'0 0 8px rgba(255,107,26,.55)':'none' }}
                className="group-hover:text-[#FF8533] transition-colors">
                {boost?'READY 100%':bars>=9?'BOOSTING!':'LOADING...'}
              </div>
            </button>
          </div>

        </div>{/* end right column */}
      </div>{/* end split layout */}

      {/* ── Bottom Design|Edit|Create|Brand pill ── */}
      <div style={{
        position:'absolute', bottom:4, left:'50%', transform:'translateX(-50%)',
        zIndex:20, display:'inline-flex', alignItems:'center', gap:4,
        borderRadius:999,
        background:'rgba(8,10,18,.97)', backdropFilter:'blur(12px)',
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
                  fontWeight:on?700:500, letterSpacing:'.04em',
                  cursor:'pointer', border:'none', transition:'all .2s',
                  background:on?'#FF6B1A':'transparent',
                  color:on?'#0A0B10':'rgba(243,236,218,.85)',
                  boxShadow:on?'0 0 20px rgba(255,107,26,.55),inset 0 1px 0 rgba(255,255,255,.15)':'none',
                }}
                onMouseEnter={e=>{if(!on){e.currentTarget.style.color='#FF8533';e.currentTarget.style.background='rgba(255,107,26,.08)';}}}
                onMouseLeave={e=>{if(!on){e.currentTarget.style.color='rgba(243,236,218,.85)';e.currentTarget.style.background='transparent';}}}
              >{m}</button>
              {idx<MODES.length-1 && <span style={{ color:'rgba(255,255,255,.18)', fontSize:12 }}>|</span>}
            </React.Fragment>
          );
        })}
      </div>

    </section>
  );
}
