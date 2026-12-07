import { useState, useRef } from 'react';
import CyclopsWaving from './svgs/CyclopsWaving';

/* ════════════════════════════════════════════════════════
   TOOL DATA — colours matched to reference screenshots
════════════════════════════════════════════════════════ */
const TOOLS = [
  {
    key: 'ps',
    abbr: 'Ps',
    name: 'Adobe Photoshop',
    tag: 'Photo & Compositing',
    card: '#FF0F7B',          /* hot pink */
    icon: '#1F3DC8',          /* Ps blue-dark */
    iconBg: 'rgba(0,0,0,.18)',
    accent: '#FF0F7B',
    tilt: -6,
    /* clapperboard stripe on top-left corner */
    stripe: true,
  },
  {
    key: 'ae',
    abbr: 'Ae',
    name: 'Adobe After Effects',
    tag: 'Motion Graphics',
    card: '#CC00FF',          /* magenta-purple */
    icon: '#00005B',
    iconBg: 'rgba(0,0,0,.18)',
    accent: '#CC00FF',
    tilt: -3,
    /* crown accent */
    crown: true,
  },
  {
    key: 'lr',
    abbr: 'Lr',
    name: 'Adobe Lightroom',
    tag: 'Photo Grading',
    card: '#BAFF00',          /* lime */
    icon: '#1A3A6C',
    iconBg: 'rgba(0,0,0,.18)',
    textColor: '#141720',     /* dark text on bright bg */
    accent: '#BAFF00',
    tilt: -1,
  },
  {
    key: 'pr',
    abbr: 'Pr',
    name: 'Adobe Premiere Pro',
    tag: 'Video Editing',
    card: '#2962FF',          /* cobalt — center hero card */
    icon: '#000D33',
    iconBg: 'rgba(0,0,0,.18)',
    accent: '#2962FF',
    tilt: 0,
    hero: true,               /* taller / lifted center card */
    stripe: true,
  },
  {
    key: 'ai',
    abbr: 'Ai',
    name: 'Adobe Illustrator',
    tag: 'Vector & Logos',
    card: '#6B00CC',          /* deep purple */
    icon: '#3D0000',
    iconBg: 'rgba(0,0,0,.18)',
    accent: '#6B00CC',
    tilt: 2,
  },
  {
    key: 'cd',
    abbr: null,
    name: 'CorelDRAW',
    tag: 'Print & Layout',
    card: '#1A3A1A',          /* dark forest green */
    icon: '#1A3A1A',
    iconBg: 'transparent',
    accent: '#44DD44',
    tilt: 4,
  },
  {
    key: 'dv',
    abbr: null,
    name: 'DaVinci Resolve',
    tag: 'Edit & Colour',
    card: '#2D1055',          /* dark violet */
    icon: '#2D1055',
    iconBg: 'transparent',
    accent: '#AA66FF',
    tilt: 7,
  },
];

/* ── Clapperboard stripes (top-left corner decoration) ── */
function Stripes({ color = '#fff' }) {
  return (
    <svg width="44" height="22" viewBox="0 0 44 22" aria-hidden="true"
      style={{ position:'absolute', top:0, left:0, borderTopLeftRadius:16, overflow:'hidden', pointerEvents:'none' }}>
      {[0,1,2,3,4].map(i => (
        <rect key={i} x={i*9-4} y={-2} width="6" height="26"
          fill={i%2===0 ? color : '#000'} opacity={i%2===0 ? .9 : .7}
          transform={`rotate(-20 ${i*9} 11)`}/>
      ))}
    </svg>
  );
}

/* ── Crown accent ─────────────────────────────────────── */
function Crown({ color = '#FFE000' }) {
  return (
    <svg width="28" height="18" viewBox="0 0 28 18" aria-hidden="true"
      style={{ position:'absolute', top:-10, left:'50%', transform:'translateX(-50%)', pointerEvents:'none' }}>
      <path d="M4 18 L4 8 L10 14 L14 2 L18 14 L24 8 L24 18 Z"
        fill={color} stroke="rgba(0,0,0,.3)" strokeWidth=".8"/>
    </svg>
  );
}

/* ── Ps / Ae / Lr / Pr / Ai app icon ─────────────────── */
function AdobeIcon({ abbr, card }) {
  const dark = card === '#BAFF00'; /* lime needs dark icon bg */
  return (
    <div style={{
      width: 52, height: 52, borderRadius: 12,
      background: dark ? 'rgba(0,0,0,.55)' : 'rgba(0,0,0,.35)',
      border: '1px solid rgba(255,255,255,.18)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,.35)',
    }}>
      <span style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 900, fontSize: 20,
        fontStyle: 'italic',
        color: '#FFFFFF',
        letterSpacing: '-0.5px',
        lineHeight: 1,
      }}>
        {abbr}
      </span>
    </div>
  );
}

/* ── CorelDRAW balloon icon ──────────────────────────── */
function CorelIcon() {
  return (
    <div style={{
      width: 52, height: 52, borderRadius: 12,
      background: 'rgba(0,0,0,.2)',
      border: '1px solid rgba(255,255,255,.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="34" height="38" viewBox="0 0 34 38" fill="none">
        {/* balloon */}
        <ellipse cx="17" cy="15" rx="11" ry="13" fill="#44DD44"/>
        <ellipse cx="17" cy="15" rx="11" ry="13" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="1"/>
        {/* balloon shine */}
        <ellipse cx="13" cy="10" rx="3.5" ry="5" fill="rgba(255,255,255,.25)"/>
        {/* seams */}
        <line x1="17" y1="2" x2="17" y2="28" stroke="rgba(255,255,255,.3)" strokeWidth=".8"/>
        <line x1="10" y1="5" x2="14" y2="28" stroke="rgba(255,255,255,.2)" strokeWidth=".8"/>
        <line x1="24" y1="5" x2="20" y2="28" stroke="rgba(255,255,255,.2)" strokeWidth=".8"/>
        {/* basket */}
        <rect x="13" y="28" width="8" height="6" rx="2" fill="#2A6B2A" stroke="#44DD44" strokeWidth=".8"/>
        {/* ropes */}
        <line x1="13" y1="28" x2="10" y2="28" stroke="#44DD44" strokeWidth=".9"/>
        <line x1="21" y1="28" x2="24" y2="28" stroke="#44DD44" strokeWidth=".9"/>
        {/* string to basket */}
        <line x1="10" y1="28" x2="13" y2="30" stroke="#44DD44" strokeWidth=".7"/>
        <line x1="24" y1="28" x2="21" y2="30" stroke="#44DD44" strokeWidth=".7"/>
      </svg>
    </div>
  );
}

/* ── DaVinci color wheel icon ────────────────────────── */
function DaVinciIcon() {
  const SEGS = [
    '#FF3B3B','#FF9900','#FFE600','#4BDE80','#3BAAFF','#9B5CFF','#FF3B8F',
  ];
  return (
    <div style={{
      width: 52, height: 52, borderRadius: 12,
      background: 'rgba(0,0,0,.2)',
      border: '1px solid rgba(255,255,255,.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
        {SEGS.map((c, i) => {
          const a0 = (i * 360) / SEGS.length - 90;
          const a1 = a0 + 360 / SEGS.length;
          const r2d = a => a * Math.PI / 180;
          const r = 17, cx = 19, cy = 19;
          const x1 = cx + r * Math.cos(r2d(a0)), y1 = cy + r * Math.sin(r2d(a0));
          const x2 = cx + r * Math.cos(r2d(a1)), y2 = cy + r * Math.sin(r2d(a1));
          return (
            <path key={i}
              d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`}
              fill={c} opacity=".9"/>
          );
        })}
        <circle cx="19" cy="19" r="8"  fill="#2D1055"/>
        <circle cx="19" cy="19" r="7"  fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="1"/>
        <circle cx="19" cy="19" r="2.5" fill="rgba(255,255,255,.75)"/>
      </svg>
    </div>
  );
}

/* ── Single tool card ─────────────────────────────────── */
function ToolCard({ tool, active, onSelect, dragging }) {
  const [hov, setHov] = useState(false);
  const lifted = (hov || active) && !dragging;
  const dark = tool.textColor === '#141720';
  const textC = dark ? '#141720' : '#FFFFFF';

  return (
    <button
      type="button"
      onClick={() => onSelect(tool.key)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={tool.name}
      aria-pressed={active}
      style={{
        position: 'relative',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'flex-end',
        gap: 0,
        width: tool.hero ? 148 : 128,
        minHeight: tool.hero ? 220 : 190,
        borderRadius: 20,
        background: tool.card,
        border: `2px solid ${active ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.12)'}`,
        boxShadow: lifted
          ? `0 0 0 3px rgba(255,255,255,.18), 0 20px 48px rgba(0,0,0,.7), 0 0 32px ${tool.accent}66`
          : `0 8px 24px rgba(0,0,0,.55)`,
        transform: lifted
          ? `rotate(0deg) translateY(-10px) scale(1.05)`
          : `rotate(${tool.tilt}deg) translateY(0) scale(1)`,
        transition: 'transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s, border-color .2s',
        cursor: 'pointer',
        userSelect: 'none',
        padding: '14px 12px 14px',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Corner decoration */}
      {tool.stripe && <Stripes color={dark ? '#000' : '#fff'} />}
      {tool.crown && <Crown />}

      {/* Halftone dots bg pattern */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, opacity: .12, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.8) 1px, transparent 1px)',
        backgroundSize: '10px 10px',
        borderRadius: 18,
      }}/>

      {/* App icon — top area */}
      <div style={{ position: 'absolute', top: 18, left: 0, right: 0, display:'flex', justifyContent:'center' }}>
        {tool.abbr       ? <AdobeIcon abbr={tool.abbr} card={tool.card}/> :
         tool.key==='cd' ? <CorelIcon/> :
                           <DaVinciIcon/>}
      </div>

      {/* Bottom text block */}
      <div style={{ width: '100%', textAlign: 'center', paddingTop: 70 }}>
        <div style={{
          fontFamily: "'Space Grotesk',sans-serif",
          fontWeight: 900, fontSize: tool.hero ? 15 : 13,
          fontStyle: 'italic',
          color: textC,
          lineHeight: 1.25,
          marginBottom: 4,
        }}>
          {tool.name}
        </div>
        {/* Divider */}
        <div style={{ width: 28, height: 1.5, background:'rgba(255,255,255,.35)', margin:'0 auto 5px' }}/>
        <div style={{
          fontFamily: 'monospace', fontSize: 9,
          letterSpacing: '.08em', textTransform: 'uppercase',
          color: dark ? 'rgba(0,0,0,.65)' : 'rgba(255,255,255,.7)',
        }}>
          {tool.tag}
        </div>
      </div>

      {/* Corner drag handle dots */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 6, right: 7,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2.5,
      }}>
        {[0,1,2,3].map(i => (
          <div key={i} style={{
            width: 3.5, height: 3.5, borderRadius: '50%',
            background: dark ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.35)',
          }}/>
        ))}
      </div>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function SoftwareCtaDock({ onInquiry }) {
  const [active, setActive] = useState(null);
  const activeTool = TOOLS.find(t => t.key === active);
  const dragRef = useRef(false);

  const handleSelect = key => {
    if (dragRef.current) return;
    setActive(a => a === key ? null : key);
  };
  const handleReset = () => setActive(null);

  return (
    <section id="contact" className="mt-10" style={{ overflowX: 'clip' }}>

      {/* ── Header ── */}
      <div className="relative flex flex-col items-center mb-6 gap-3">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          style={{
            background:'rgba(255,255,255,.07)',
            backdropFilter:'blur(10px)',
            border:'1px solid rgba(255,255,255,.14)',
          }}
        >
          <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF6B1A', display:'inline-block', boxShadow:'0 0 8px rgba(255,107,26,.8)' }}/>
          <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'0.68rem', fontWeight:800, letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(245,240,225,.75)' }}>
            TOOLBOX
          </span>
        </div>

        {/* Title */}
        <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontStyle:'italic', fontSize:'clamp(1.6rem,4vw,2.4rem)', color:'#F5F0E1', letterSpacing:'-0.02em', textAlign:'center', lineHeight:1.1, margin:0 }}>
          My Creative Toolbox{' '}
          <span style={{ display:'inline-block', background:'#FFE000', color:'#141720', borderRadius:10, padding:'0 10px 2px', fontStyle:'italic', fontSize:'.85em', verticalAlign:'middle', marginLeft:4 }}>
            Toolbox
          </span>
        </h2>

        <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'.85rem', color:'rgba(245,240,225,.5)', margin:0 }}>
          These are the tools I use to bring my ideas to life.
        </p>

        {/* Reset — absolute top-right */}
        <button
          type="button"
          onClick={handleReset}
          style={{
            position:'absolute', top:0, right:0,
            fontFamily:"'Space Grotesk',sans-serif",
            fontSize:'0.68rem', fontWeight:700, letterSpacing:'.06em',
            color: active ? 'rgba(245,240,225,.65)' : 'rgba(245,240,225,.22)',
            background:'none', border:'none',
            cursor: active ? 'pointer' : 'default',
            transition:'color .2s', padding:'4px 2px',
            display:'flex', alignItems:'center', gap:4,
          }}
          aria-label="Reset layout"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M11 2.5A5.5 5.5 0 1 0 12 7h-1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            <path d="M12 2.5 L11 4.5 L9 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Reset Layout
        </button>
      </div>

      {/* ── 7 Cards — horizontal scroll mobile, fan row desktop ── */}
      <div
        className="flex items-end justify-center gap-3 sm:gap-4"
        style={{
          overflowX: 'auto',
          scrollbarWidth: 'none', msOverflowStyle: 'none',
          paddingBottom: 16, paddingTop: 20,
          paddingLeft: 12, paddingRight: 12,
        }}
      >
        {TOOLS.map(tool => (
          <ToolCard
            key={tool.key}
            tool={tool}
            active={active === tool.key}
            onSelect={handleSelect}
            dragging={dragRef.current}
          />
        ))}
      </div>

      {/* ── Active tool note ── */}
      <div className="min-h-[1.5em] text-center mt-2 px-4" aria-live="polite">
        {activeTool && (
          <p style={{
            fontFamily:"'Space Grotesk',sans-serif", fontSize:'.76rem', fontWeight:500,
            color:'rgba(245,240,225,.6)', letterSpacing:'.01em',
            animation:'tmIn .15s ease both',
          }}>
            <style>{`@keyframes tmIn{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:translateY(0)}}`}</style>
            <span style={{ color:'#FF6B1A', marginRight:6 }}>→</span>
            {activeTool.tag} — {activeTool.name}
          </p>
        )}
      </div>

      {/* ── Workflow line ── */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6" style={{ opacity:.8 }}>
        {[
          { t:'DESIGN',  c:'#FF6B1A', star:true },
          { t:'EDIT',    c:'#F5F0E1', bold:true },
          { t:'ANIMATE', c:'#2962FF', star:true },
          { t:'CREATE',  c:'#FF6B1A' },
        ].map((w, i, arr) => (
          <>
            <span key={w.t} style={{
              fontFamily:"'Space Grotesk',sans-serif",
              fontWeight: w.bold ? 900 : 800,
              fontStyle: w.bold ? 'italic' : undefined,
              fontSize:'0.75rem', letterSpacing:'.18em',
              textTransform:'uppercase', color: w.c,
            }}>
              {w.t}
            </span>
            {i < arr.length-1 && (
              <span key={`sep-${i}`} style={{ color:'rgba(255,107,26,.6)', fontSize:14, lineHeight:1 }}>✦</span>
            )}
          </>
        ))}
      </div>

      {/* ── CTA + Cyclops ── */}
      <div className="mt-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
        <button onClick={onInquiry}
          className="w-full sm:flex-1 sm:max-w-[540px] rounded-[22px] flex items-center justify-between cursor-pointer text-left transition-transform duration-200 hover:-translate-y-0.5"
          style={{
            background:'linear-gradient(90deg,#FF6B1A 0%,#FF8533 100%)',
            color:'#101218', border:'none',
            padding:'18px 22px',
            boxShadow:'0 10px 28px rgba(255,107,26,.3)',
            fontFamily:"'Space Grotesk',sans-serif",
          }}
        >
          <span className="font-extrabold leading-tight"
            style={{ fontSize:'clamp(1.05rem,2.5vw,1.4rem)', color:'#101218' }}>
            Let's Create<br/>Something <em>Amazing!</em>
          </span>
          <span className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold shrink-0 ml-3"
            style={{ background:'#101218', color:'#FF6B1A' }}>→</span>
        </button>

        <div className="hidden sm:block" style={{ marginTop:-8, marginBottom:-20 }}>
          <CyclopsWaving width={120} height={108}/>
        </div>
      </div>
    </section>
  );
}
