import React, { useState, useRef, useEffect } from 'react';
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
   ORBITAL ICONS — animated, hover/click interactive
═══════════════════════════════════════════════════════ */
const ORBIT_TOOLS = [
  /* Far bottom-left — Ps */
  { key:'ps', abbr:'Ps', name:'Photoshop',    ac:'#31A8FF', x: 2,  y:80 },
  /* Left lower — Ae */
  { key:'ae', abbr:'Ae', name:'After Effects', ac:'#9999FF', x: 8,  y:60 },
  /* Left mid — Lr */
  { key:'lr', abbr:'Lr', name:'Lightroom',     ac:'#4FCCFF', x:12,  y:38 },
  /* Top — Pr (the hero "active" icon, slightly above card top-center) */
  { key:'pr', abbr:'Pr', name:'Premiere Pro',  ac:'#FF6B1A', x:36,  y: 4 },
  /* Top-right — Ai */
  { key:'ai', abbr:'Ai', name:'Illustrator',   ac:'#FF9A00', x:60,  y:10 },
  /* Right upper — CorelDRAW */
  { key:'cd', abbr:null, name:'CorelDRAW',     ac:'#44DD44', x:78,  y:24 },
  /* Right mid — DaVinci */
  { key:'dv', abbr:null, name:'DaVinci',       ac:'#AA66FF', x:84,  y:46 },
];

function CorelIcon({ s=22 }) {
  return (
    <svg width={s} height={s} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <ellipse cx="11" cy="9" rx="6" ry="7" fill="#44DD44" opacity=".9"/>
      <ellipse cx="8.5" cy="6.5" rx="2" ry="3.5" fill="rgba(255,255,255,.25)"/>
      <line x1="11" y1="2" x2="11" y2="16" stroke="rgba(255,255,255,.22)" strokeWidth=".7"/>
      <rect x="8" y="15" width="6" height="4" rx="1.5" fill="#2A6B2A" stroke="#44DD44" strokeWidth=".6"/>
      <line x1="8" y1="15" x2="6" y2="15" stroke="#44DD44" strokeWidth=".8"/>
      <line x1="14" y1="15" x2="16" y2="15" stroke="#44DD44" strokeWidth=".8"/>
    </svg>
  );
}
function DaVinciIcon({ s=22 }) {
  const C=['#FF3B3B','#FF9900','#FFE600','#4BDE80','#3BAAFF','#9B5CFF','#FF3B8F'];
  return (
    <svg width={s} height={s} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {C.map((c,i)=>{
        const a0=(i*360/C.length-90)*Math.PI/180, a1=a0+2*Math.PI/C.length;
        const r=9,cx=11,cy=11;
        const x1=cx+r*Math.cos(a0),y1=cy+r*Math.sin(a0),x2=cx+r*Math.cos(a1),y2=cy+r*Math.sin(a1);
        return <path key={i} d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`} fill={c} opacity=".88"/>;
      })}
      <circle cx="11" cy="11" r="4" fill="#141720"/>
      <circle cx="11" cy="11" r="1.5" fill="rgba(255,255,255,.7)"/>
    </svg>
  );
}

function OrbitalIcons() {
  const [active, setActive] = useState(null);
  const [hov, setHov]       = useState(null);
  /* Animated float offset per icon */
  const offsets = useRef(ORBIT_TOOLS.map((_,i) => ({ t: i * 0.9, vy: 0 })));
  const animRef = useRef(null);
  const divRefs = useRef({});

  useEffect(() => {
    let last = performance.now();
    const tick = () => {
      const now = performance.now();
      const dt  = Math.min((now - last) / 1000, 0.05);
      last = now;
      offsets.current.forEach((o, i) => {
        o.t += dt * (0.5 + i * 0.08);
        const dy = Math.sin(o.t) * 5; // px float amplitude
        const el = divRefs.current[ORBIT_TOOLS[i].key];
        if (el) {
          el.style.transform = `translate(-50%, calc(-50% + ${dy}px))`;
        }
      });
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <>
      {/* Arc track SVG — wider ellipse matching new icon positions */}
      <svg aria-hidden="true" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:1 }} viewBox="0 0 480 540" preserveAspectRatio="xMidYMid meet">
        <ellipse cx="235" cy="275" rx="220" ry="240" fill="none" stroke="rgba(245,240,225,0.055)" strokeWidth="1" strokeDasharray="4 8"/>
        {ORBIT_TOOLS.map((t,i) => {
          if (!i) return null;
          const p = ORBIT_TOOLS[i-1];
          return <line key={t.key} x1={p.x/100*480} y1={p.y/100*540} x2={t.x/100*480} y2={t.y/100*540} stroke="rgba(245,240,225,0.08)" strokeWidth=".6"/>;
        })}
        {ORBIT_TOOLS.map(t => <circle key={t.key} cx={t.x/100*480} cy={t.y/100*540} r="2" fill="rgba(245,240,225,0.12)"/>)}
      </svg>

      {/* Icon buttons */}
      {ORBIT_TOOLS.map(t => {
        const on  = active === t.key;
        const hovering = hov === t.key;
        const lit = on || hovering;
        const sz  = lit ? 52 : 44;
        return (
          <button
            key={t.key}
            ref={el => { divRefs.current[t.key] = el; }}
            type="button"
            onClick={() => setActive(a => a===t.key ? null : t.key)}
            onMouseEnter={() => setHov(t.key)}
            onMouseLeave={() => setHov(null)}
            title={t.name}
            aria-pressed={on}
            style={{
              position:'absolute', left:`${t.x}%`, top:`${t.y}%`,
              transform:'translate(-50%,-50%)',
              zIndex:20, background:'none', border:'none', cursor:'pointer', padding:0,
              display:'flex', flexDirection:'column', alignItems:'center', gap:5,
            }}
          >
            {/* Glow ring for active */}
            {on && (
              <div style={{
                position:'absolute', inset:-8, borderRadius:16, zIndex:-1,
                background:`radial-gradient(circle, ${t.ac}33 0%, transparent 70%)`,
                animation:'orbitGlowPulse 1.2s ease-in-out infinite alternate',
              }}/>
            )}
            <div style={{
              width:sz, height:sz, borderRadius:14,
              background: lit
                ? `linear-gradient(145deg, ${t.ac}22, rgba(14,17,27,.96))`
                : 'rgba(14,17,27,0.80)',
              border:`1.5px solid ${lit ? t.ac : 'rgba(245,240,225,0.14)'}`,
              boxShadow: on
                ? t.key==='pr'
                  ? `0 0 0 3px rgba(255,107,26,.55), 0 0 0 5px rgba(41,98,255,.3), 0 0 28px rgba(255,107,26,.8)`
                  : `0 0 0 3px ${t.ac}55, 0 0 24px ${t.ac}77`
                : hovering
                ? `0 0 0 2px ${t.ac}44, 0 0 14px ${t.ac}44`
                : '0 4px 16px rgba(0,0,0,.5)',
              display:'flex', alignItems:'center', justifyContent:'center',
              transition:'all .25s cubic-bezier(.34,1.56,.64,1)',
              backdropFilter:'blur(10px)',
              transform: on ? 'rotate(8deg)' : hovering ? 'scale(1.1)' : 'scale(1)',
            }}>
              {t.abbr
                ? <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:lit?16:13, fontStyle:'italic', color:lit?t.ac:'rgba(245,240,225,.7)', transition:'all .2s', letterSpacing:'-.3px' }}>{t.abbr}</span>
                : t.key==='cd' ? <CorelIcon s={lit?24:18}/> : <DaVinciIcon s={lit?24:18}/>
              }
            </div>
            {lit && (
              <div style={{
                background:'rgba(10,12,20,.96)', backdropFilter:'blur(8px)',
                border:`1px solid ${t.ac}55`,
                borderRadius:8, padding:'3px 8px',
                fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
                fontSize:'.6rem', letterSpacing:'.05em', textTransform:'uppercase',
                color:t.ac, whiteSpace:'nowrap',
                boxShadow:`0 0 10px ${t.ac}44`,
                animation:'orbitLabelIn .15s ease both',
              }}>
                {t.name}
              </div>
            )}
          </button>
        );
      })}
      <style>{`
        @keyframes orbitLabelIn{from{opacity:0;transform:translateY(-4px) scale(.9)}to{opacity:1;transform:none}}
        @keyframes orbitGlowPulse{from{opacity:.6}to{opacity:1}}
      `}</style>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   FLIP CARD FRONT — interactive 3D pop-out composition
═══════════════════════════════════════════════════════ */

/* ── Software badge ───────────────────────────────────── */
function AppBadge({ abbr, name, bg, textColor='#fff', glow, style: s }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{ position:'absolute', cursor:'default', zIndex:5, ...s }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{
        width:40, height:40, borderRadius:10,
        background: bg,
        boxShadow: hov ? `0 0 0 2px ${glow}, 0 0 20px ${glow}` : `0 4px 14px rgba(0,0,0,.45)`,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:14,
        fontStyle:'italic', color:textColor,
        backdropFilter:'blur(6px)',
        transform: hov ? 'scale(1.18) translateZ(10px)' : 'scale(1)',
        transition:'transform .22s cubic-bezier(.34,1.56,.64,1), box-shadow .22s',
      }}>
        {abbr}
      </div>
      {hov && (
        <div style={{
          position:'absolute', bottom:'calc(100% + 5px)', left:'50%',
          transform:'translateX(-50%)',
          background:'rgba(10,12,20,.95)', backdropFilter:'blur(8px)',
          border:`1px solid ${glow}66`, borderRadius:7,
          padding:'3px 8px', whiteSpace:'nowrap',
          fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
          fontSize:'.58rem', letterSpacing:'.05em', textTransform:'uppercase',
          color: glow, boxShadow:`0 0 10px ${glow}44`,
          animation:'orbitLabelIn .15s ease both',
          pointerEvents:'none',
        }}>
          {name}
        </div>
      )}
    </div>
  );
}

/* ── Design prop: 3D cube ─────────────────────────────── */
function Cube3D({ color, x, y, sz=18, delay=0 }) {
  return (
    <div style={{
      position:'absolute', left:x, top:y,
      width:sz, height:sz,
      animation:`propFloat 3.2s ${delay}s ease-in-out infinite`,
      pointerEvents:'none', zIndex:4,
    }}>
      <svg width={sz} height={sz} viewBox="0 0 20 20" fill="none">
        <path d="M10 2 L18 6 L18 14 L10 18 L2 14 L2 6 Z" fill={color} opacity=".85"/>
        <path d="M10 2 L10 10 L18 6" fill="none" stroke="rgba(255,255,255,.4)" strokeWidth="1"/>
        <path d="M10 10 L10 18" stroke="rgba(0,0,0,.3)" strokeWidth=".8"/>
        <path d="M10 10 L2 6"  stroke="rgba(255,255,255,.25)" strokeWidth=".8"/>
      </svg>
    </div>
  );
}

/* ── Design prop: easel ───────────────────────────────── */
function EaselProp({ style: s }) {
  return (
    <div style={{ position:'absolute', animation:'propFloat 4s .6s ease-in-out infinite', zIndex:4, ...s }}>
      <svg width="52" height="58" viewBox="0 0 52 58" fill="none">
        {/* Legs */}
        <line x1="10" y1="14" x2="4" y2="54"  stroke="#8B6914" strokeWidth="2" strokeLinecap="round"/>
        <line x1="42" y1="14" x2="48" y2="54" stroke="#8B6914" strokeWidth="2" strokeLinecap="round"/>
        <line x1="26" y1="40" x2="26" y2="54" stroke="#8B6914" strokeWidth="2" strokeLinecap="round"/>
        {/* Cross bar */}
        <line x1="8" y1="38" x2="44" y2="38"  stroke="#8B6914" strokeWidth="1.5"/>
        {/* Canvas */}
        <rect x="8" y="6" width="36" height="30" rx="3" fill="#F5F0E1" stroke="#C4A97D" strokeWidth="1.5"/>
        {/* Sketch lines */}
        <path d="M14 24 Q22 15 32 20 Q38 23 36 28" fill="none" stroke="#888" strokeWidth="1" opacity=".6"/>
        <circle cx="20" cy="20" r="3" fill="#FFB020" opacity=".5"/>
      </svg>
    </div>
  );
}

/* ── Design prop: color swatches ──────────────────────── */
function SwatchDeck({ style: s }) {
  const cols = ['#FF6B1A','#2962FF','#FACC15','#EC4899','#4ADE80','#A78BFA'];
  return (
    <div style={{ position:'absolute', animation:'propFloat 3.6s 1s ease-in-out infinite', zIndex:4, ...s }}>
      {cols.map((c, i) => (
        <div key={c} style={{
          position:'absolute',
          left: i * 7, top: i * 2,
          width:28, height:40, borderRadius:6,
          background: c,
          boxShadow:'0 2px 6px rgba(0,0,0,.35)',
          transform:`rotate(${(i - 2.5) * 7}deg)`,
        }}/>
      ))}
    </div>
  );
}

/* ── Design prop: drawing tablet ──────────────────────── */
function TabletProp({ style: s }) {
  return (
    <div style={{ position:'absolute', animation:'propFloat 3.8s .2s ease-in-out infinite', zIndex:4, ...s }}>
      <svg width="58" height="40" viewBox="0 0 58 40" fill="none">
        {/* Tablet body */}
        <rect x="1" y="1" width="56" height="38" rx="6" fill="#1a1f2e" stroke="#2962FF" strokeWidth="1.5"/>
        {/* Active area */}
        <rect x="8" y="7" width="38" height="26" rx="3" fill="#141720" stroke="rgba(41,98,255,.4)" strokeWidth="1"/>
        {/* Mesh lines */}
        {[0,1,2,3].map(i => <line key={i} x1="8" y1={12+i*5} x2="46" y2={12+i*5} stroke="rgba(41,98,255,.15)" strokeWidth=".5"/>)}
        {/* Nib indicator dot */}
        <circle cx="28" cy="20" r="2.5" fill="#2962FF" opacity=".8"/>
        <circle cx="28" cy="20" r="5"   fill="none" stroke="#2962FF" strokeWidth=".8" opacity=".4"/>
        {/* Side buttons */}
        <rect x="52" y="12" width="4" height="6" rx="2" fill="#2962FF" opacity=".7"/>
        <rect x="52" y="22" width="4" height="6" rx="2" fill="#2962FF" opacity=".5"/>
      </svg>
    </div>
  );
}

/* ── Figma icon ───────────────────────────────────────── */
function FigmaIcon({ style: s }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{ position:'absolute', cursor:'default', zIndex:5, ...s }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div style={{
        width:40, height:40, borderRadius:10,
        background:'rgba(14,17,27,.88)',
        boxShadow: hov ? '0 0 0 2px rgba(255,100,80,.8), 0 0 20px rgba(255,100,80,.5)' : '0 4px 14px rgba(0,0,0,.45)',
        display:'flex', alignItems:'center', justifyContent:'center',
        backdropFilter:'blur(6px)',
        transform: hov ? 'scale(1.18)' : 'scale(1)',
        transition:'transform .22s cubic-bezier(.34,1.56,.64,1), box-shadow .22s',
      }}>
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
          <rect x="0"  y="0"  width="10" height="8" rx="4" fill="#FF7262"/>
          <rect x="10" y="0"  width="10" height="8" rx="4" fill="#1ABCFE"/>
          <rect x="0"  y="8"  width="10" height="8" rx="4" fill="#A259FF"/>
          <rect x="0"  y="16" width="10" height="8" rx="4" fill="#0ACF83"/>
          <circle cx="15" cy="12" r="5" fill="#1ABCFE"/>
        </svg>
      </div>
      {hov && (
        <div style={{
          position:'absolute', bottom:'calc(100% + 5px)', left:'50%',
          transform:'translateX(-50%)',
          background:'rgba(10,12,20,.95)', backdropFilter:'blur(8px)',
          border:'1px solid rgba(255,100,80,.4)', borderRadius:7,
          padding:'3px 8px', whiteSpace:'nowrap',
          fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
          fontSize:'.58rem', letterSpacing:'.05em', textTransform:'uppercase',
          color:'#FF7262', pointerEvents:'none',
          animation:'orbitLabelIn .15s ease both',
        }}>Figma</div>
      )}
    </div>
  );
}

/* ── Rainbow aura ribbon ──────────────────────────────── */
function RainbowAura() {
  return (
    <div style={{
      position:'absolute', bottom:'-8%', left:'-10%', right:'-10%',
      height:'52%', zIndex:3, pointerEvents:'none', overflow:'visible',
    }}>
      <svg viewBox="0 0 300 120" style={{ width:'100%', height:'100%', overflow:'visible' }}>
        <defs>
          <linearGradient id="aura1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#FF6B1A"/>
            <stop offset="35%"  stopColor="#EC4899"/>
            <stop offset="65%"  stopColor="#3B82F6"/>
            <stop offset="100%" stopColor="#A78BFA"/>
          </linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {/* Main ribbon */}
        <path d="M-20 60 C40 20, 120 80, 180 40 C220 15, 260 60, 320 50"
          fill="none" stroke="url(#aura1)" strokeWidth="12" strokeLinecap="round"
          opacity=".75" filter="url(#glow)"/>
        {/* Thinner shimmer */}
        <path d="M-20 70 C60 30, 130 90, 190 50 C230 25, 265 70, 325 58"
          fill="none" stroke="url(#aura1)" strokeWidth="5" strokeLinecap="round"
          opacity=".5"/>
        {/* Paint drips */}
        <path d="M220 55 C224 70, 222 85, 226 95 C228 102, 232 105, 230 112" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" opacity=".7"/>
        <ellipse cx="230" cy="114" rx="4" ry="2.5" fill="#EC4899" opacity=".6"/>
        <path d="M252 50 C255 62, 253 75, 258 83 C260 89, 264 92, 262 100" fill="none" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" opacity=".6"/>
        <ellipse cx="262" cy="102" rx="3.5" ry="2" fill="#3B82F6" opacity=".55"/>
      </svg>
    </div>
  );
}

/* ── Atom/node wireframe ──────────────────────────────── */
function AtomIcon({ style: s }) {
  return (
    <div style={{ position:'absolute', animation:'propFloat 3s .4s ease-in-out infinite', pointerEvents:'none', zIndex:4, ...s }}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="14" rx="12" ry="5"  stroke="#FF6B1A" strokeWidth="1.2" opacity=".7"/>
        <ellipse cx="14" cy="14" rx="12" ry="5"  stroke="#2962FF" strokeWidth="1" opacity=".6" transform="rotate(60 14 14)"/>
        <ellipse cx="14" cy="14" rx="12" ry="5"  stroke="#EC4899" strokeWidth="1" opacity=".5" transform="rotate(120 14 14)"/>
        <circle cx="14" cy="14" r="2.5" fill="#FACC15"/>
      </svg>
    </div>
  );
}

/* ── The main front face ──────────────────────────────── */
function FlipCardFront({ cardFlipped }) {
  return (
    <div style={{
      position:'absolute', inset:0,
      backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
      borderRadius:24,
      background:'#F5F0E1',
      boxShadow:'0 32px 80px rgba(0,0,0,.55)',
      overflow:'visible',
      transformStyle:'preserve-3d',
    }}>
      <style>{`
        @keyframes propFloat {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes propFloatR {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-8px) rotate(-2deg); }
        }
      `}</style>

      {/* Layer 1: Base card (clipped for card bg) */}
      <div style={{
        position:'absolute', inset:0, borderRadius:24,
        background:'linear-gradient(160deg,#F8F3E8 0%,#EDE8D8 100%)',
        boxShadow:'inset 0 2px 12px rgba(0,0,0,.08)',
        overflow:'hidden', zIndex:1,
      }}>
        {/* Inner ambient warm shadow */}
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 50% 115%, rgba(255,107,26,.12) 0%, transparent 65%)', pointerEvents:'none' }}/>
      </div>

      {/* Rainbow aura ribbon (Layer 1 overlay, z:3) */}
      <RainbowAura />

      {/* Layer 2: Portrait — head pops above card top */}
      <div style={{
        position:'absolute',
        bottom:'-4%', left:'50%',
        transform:'translateX(-50%) translateZ(35px)',
        width:'88%', height:'108%',
        zIndex:6, pointerEvents:'none',
      }}>
        <img
          src="/spikey-portrait-cutout.png"
          alt="Spikey Siva"
          style={{
            width:'100%', height:'100%',
            objectFit:'contain', objectPosition:'bottom center',
            display:'block', userSelect:'none',
            filter:'drop-shadow(0 12px 28px rgba(0,0,0,.55))',
          }}
          draggable={false}
          onError={e => {
            /* Fallback: show regular portrait if cutout missing */
            e.currentTarget.src = '/spikey-portrait.png';
            e.currentTarget.style.objectFit = 'cover';
            e.currentTarget.style.objectPosition = 'top center';
            e.currentTarget.style.borderRadius = '20px';
          }}
        />
      </div>

      {/* Layer 3: Design props */}
      {/* Bottom-left props */}
      <TabletProp style={{ bottom:'6%', left:'-8%', transform:'translateZ(65px) rotate(-8deg)' }}/>
      <Cube3D color="#FF6B1A" x="-2%" y="52%" sz={16} delay={0}/>
      <Cube3D color="#3B82F6" x="4%"  y="62%" sz={13} delay={0.5}/>
      <Cube3D color="#FACC15" x="10%" y="68%" sz={11} delay={1}/>
      <AtomIcon style={{ left:'2%', top:'30%' }}/>

      {/* Bottom-right props */}
      <EaselProp style={{ bottom:'4%', right:'-10%', transform:'translateZ(65px) rotate(6deg)' }}/>
      <SwatchDeck style={{ bottom:'12%', right:'-5%', transform:'translateZ(60px) rotate(-4deg)' }}/>
      <Cube3D color="#A78BFA" x="80%" y="58%" sz={12} delay={0.3}/>
      <Cube3D color="#EC4899" x="86%" y="66%" sz={10} delay={0.8}/>

      {/* Layer 4: Software badges — high z */}
      {/* Left side */}
      <AppBadge abbr="Ai" name="Illustrator"
        bg="linear-gradient(145deg,#FF9A00,#FF6B1A)" textColor="#141720" glow="#FF9A00"
        style={{ left:'-12%', top:'28%', transform:'translateZ(85px)' }}
      />
      <AppBadge abbr="Ps" name="Photoshop"
        bg="linear-gradient(145deg,#001E36,#003260)" textColor="#31A8FF" glow="#31A8FF"
        style={{ left:'-16%', top:'46%', transform:'translateZ(85px)' }}
      />

      {/* Right side */}
      <FigmaIcon style={{ right:'-12%', top:'24%', transform:'translateZ(85px)' }}/>
      <AppBadge abbr="Ae" name="After Effects"
        bg="linear-gradient(145deg,#00005B,#1A006E)" textColor="#9999FF" glow="#9999FF"
        style={{ right:'-14%', top:'43%', transform:'translateZ(85px)' }}
      />

      {/* Top badge */}
      <AppBadge abbr="Pr" name="Premiere Pro"
        bg="linear-gradient(145deg,#2D004D,#4A0075)" textColor="#EA77FF" glow="#EA77FF"
        style={{ right:'8%', top:'-6%', transform:'translateZ(85px)' }}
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
  /* Mouse-tilt for the front card */
  const tiltRef   = useRef({ rx:0, ry:0 });
  const tiltDiv   = useRef(null);
  const tiltRaf   = useRef(null);

  /* Smooth lerp tilt on mouse-move over the left column */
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
      if (tiltDiv.current) {
        tiltDiv.current.style.transform =
          `rotate(-8deg) rotateX(${tiltRef.current.rx}deg) rotateY(${tiltRef.current.ry}deg)`;
      }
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
      if (tiltDiv.current) {
        tiltDiv.current.style.transform =
          `rotate(-8deg) rotateX(${tiltRef.current.rx}deg) rotateY(${tiltRef.current.ry}deg)`;
      }
      if (Math.abs(tiltRef.current.rx) + Math.abs(tiltRef.current.ry) > 0.05) {
        tiltRaf.current = requestAnimationFrame(reset);
      }
    };
    cancelAnimationFrame(tiltRaf.current);
    tiltRaf.current = requestAnimationFrame(reset);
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
      {/* ── Split two-column layout ── */}
      <div
        className="relative flex flex-col lg:flex-row gap-6"
        style={{ minHeight:'clamp(360px,60vw,520px)', padding:'clamp(8px,2vw,24px) clamp(16px,3vw,36px) 0', zIndex:1 }}
      >

        {/* ── LEFT: Orbital icons + flip card ── */}
        <div
          className="flex-1 lg:max-w-[52%] relative flex items-center justify-center"
          style={{ minHeight:'clamp(300px,45vw,500px)' }}
          onMouseMove={handleTiltMove}
          onMouseLeave={handleTiltLeave}
        >
          <div style={{ position:'relative', width:'clamp(300px,42vw,480px)', height:'clamp(340px,50vw,540px)' }}>

            <OrbitalIcons />

            {/* ── Flip card centered ── */}
            <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', perspective:'1200px', zIndex:10 }}>
              <div
                ref={tiltDiv}
                onClick={() => { setCardFlipped(f => !f); cancelAnimationFrame(tiltRaf.current); if(tiltDiv.current){tiltRef.current={rx:0,ry:0};tiltDiv.current.style.transform='rotate(-8deg) rotateY('+(cardFlipped?'0':'180')+'deg)';} }}
                role="button" tabIndex={0}
                aria-label={cardFlipped ? 'Click to see portrait' : 'Click to see About Me'}
                onKeyDown={e => { if (e.key==='Enter'||e.key===' ') setCardFlipped(f=>!f); }}
                style={{
                  position:'relative',
                  width:'clamp(190px,24vw,270px)', aspectRatio:'3/4',
                  cursor:'pointer', transformStyle:'preserve-3d',
                  transform:`rotate(-8deg) ${cardFlipped?'rotateY(180deg)':'rotateY(0deg)'}`,
                  transition: cardFlipped ? 'transform .7s cubic-bezier(.4,0,.2,1)' : 'none',
                }}
              >
                {/* Front — Interactive 3D layered composition */}
                <FlipCardFront cardFlipped={cardFlipped} />
                {/* Back */}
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
