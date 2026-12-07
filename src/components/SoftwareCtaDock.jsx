import { useState } from 'react';
import CyclopsWaving from './svgs/CyclopsWaving';

/* ── CorelDRAW hot-air balloon SVG ───────────────────── */
function CoreldrawBadge() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-label="CorelDRAW">
      {/* cream rounded square background */}
      <rect width="52" height="52" rx="13" fill="#F5F0E1"/>
      {/* balloon body */}
      <ellipse cx="26" cy="22" rx="10" ry="12" fill="#141720"/>
      {/* balloon highlight stripes */}
      <path d="M20 14 Q23 11 26 14 Q29 11 32 14" fill="none" stroke="#F5F0E1" strokeWidth="1.2" strokeLinecap="round"/>
      <ellipse cx="26" cy="22" rx="10" ry="12" fill="none" stroke="#141720" strokeWidth="0.5"/>
      {/* balloon vertical segments */}
      <line x1="26" y1="10" x2="26" y2="34" stroke="#F5F0E1" strokeWidth="0.8" opacity=".4"/>
      <line x1="19" y1="13" x2="23" y2="34" stroke="#F5F0E1" strokeWidth="0.8" opacity=".3"/>
      <line x1="33" y1="13" x2="29" y2="34" stroke="#F5F0E1" strokeWidth="0.8" opacity=".3"/>
      {/* basket */}
      <rect x="22.5" y="34" width="7" height="5" rx="2" fill="#141720" stroke="#F5F0E1" strokeWidth="1"/>
      {/* ropes */}
      <line x1="23" y1="34" x2="20.5" y2="34" stroke="#F5F0E1" strokeWidth="0.9" strokeLinecap="round"/>
      <line x1="29" y1="34" x2="31.5" y2="34" stroke="#F5F0E1" strokeWidth="0.9" strokeLinecap="round"/>
      {/* bottom dots */}
      <circle cx="22" cy="43" r="1" fill="#141720" opacity=".5"/>
      <circle cx="26" cy="44" r="1" fill="#141720" opacity=".5"/>
      <circle cx="30" cy="43" r="1" fill="#141720" opacity=".5"/>
    </svg>
  );
}

/* ── DaVinci Resolve aperture color wheel ────────────── */
function DaVinciBadge() {
  const COLORS = ['#FF3B3B','#FF9900','#FFE600','#4BDE80','#3BAAFF','#9B5CFF','#FF3B8F'];
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-label="DaVinci Resolve">
      {/* dark circle bg */}
      <circle cx="26" cy="26" r="26" fill="#141720"/>
      <circle cx="26" cy="26" r="25" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1"/>
      {/* 7-segment color wheel */}
      {COLORS.map((color, i) => {
        const startAngle = (i * 360) / COLORS.length - 90;
        const endAngle   = startAngle + 360 / COLORS.length;
        const toRad = a => (a * Math.PI) / 180;
        const r = 18;
        const cx = 26, cy = 26;
        const x1 = cx + r * Math.cos(toRad(startAngle));
        const y1 = cy + r * Math.sin(toRad(startAngle));
        const x2 = cx + r * Math.cos(toRad(endAngle));
        const y2 = cy + r * Math.sin(toRad(endAngle));
        const large = endAngle - startAngle > 180 ? 1 : 0;
        return (
          <path
            key={i}
            d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`}
            fill={color}
            opacity={0.88}
          />
        );
      })}
      {/* center dark circle */}
      <circle cx="26" cy="26" r="10" fill="#141720"/>
      <circle cx="26" cy="26" r="9"  fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1"/>
      {/* center dot */}
      <circle cx="26" cy="26" r="3"  fill="rgba(255,255,255,.7)"/>
    </svg>
  );
}

/* ── Pr special: orange→cobalt glass aura badge ──────── */
function PrBadge({ lifted }) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      {/* glow aura — only visible when lifted/active */}
      <div style={{
        position: 'absolute',
        inset: -8,
        borderRadius: 20,
        background: 'linear-gradient(135deg, rgba(255,107,26,.55) 0%, rgba(41,98,255,.55) 100%)',
        filter: 'blur(14px)',
        opacity: lifted ? 1 : 0,
        transition: 'opacity .3s',
        zIndex: 0,
        pointerEvents: 'none',
      }}/>
      {/* always-on subtle rim */}
      <div style={{
        position: 'absolute',
        inset: -3,
        borderRadius: 17,
        background: 'linear-gradient(135deg, #FF6B1A 0%, #2962FF 100%)',
        opacity: lifted ? 0.9 : 0.4,
        transition: 'opacity .3s',
        zIndex: 0,
        pointerEvents: 'none',
      }}/>
      {/* badge face */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: 64, height: 64, borderRadius: 15,
        background: lifted
          ? 'linear-gradient(145deg,#1a0540 0%,#0d2080 100%)'
          : 'linear-gradient(145deg,#120330 0%,#0a1860 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background .25s',
      }}>
        <span style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 900, fontSize: 22,
          fontStyle: 'italic',
          color: '#FFFFFF',
          letterSpacing: '-0.5px',
          textShadow: '0 2px 8px rgba(41,98,255,.5)',
        }}>Pr</span>
      </div>
    </div>
  );
}

/* ── Cream square badge (Ps, Ae, Lr, Ai) ────────────── */
function CreamBadge({ label, lifted }) {
  const accent = lifted ? '#FF6B1A' : '#141720';
  return (
    <div style={{
      width: 64, height: 64, borderRadius: 15,
      background: lifted
        ? 'linear-gradient(145deg,#fff8f0 0%,#F5F0E1 100%)'
        : '#F5F0E1',
      boxShadow: lifted
        ? '0 0 0 2px rgba(255,107,26,.6), 0 0 20px rgba(255,107,26,.35), 0 8px 24px rgba(0,0,0,.45)'
        : '0 4px 16px rgba(0,0,0,.35)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'background .2s, box-shadow .25s',
    }}>
      <span style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 900, fontSize: 20,
        fontStyle: 'italic',
        color: accent,
        letterSpacing: '-0.5px',
        transition: 'color .2s',
      }}>
        {label}
      </span>
    </div>
  );
}

/* ── Tool data ─────────────────────────────────────────  */
const TOOLS = [
  { key:'ps', label:'Ps',  name:'Photoshop',    note:'Photo compositing, retouching & raster artwork for social, print, and web.' },
  { key:'ae', label:'Ae',  name:'After Effects', note:'Motion graphics, logo stings, animated infographics, and VFX compositing.' },
  { key:'lr', label:'Lr',  name:'Lightroom',     note:'Non-destructive editing, batch processing, and professional color grading.' },
  { key:'pr', label:'Pr',  name:'Premiere Pro',  note:'Primary video edit — multicam, color grades, pacing, music sync, delivery.' },
  { key:'ai', label:'Ai',  name:'Illustrator',   note:'All vector work — logos, icons, type, packaging, and print-ready exports.' },
  { key:'cd', label:null,  name:'CorelDRAW',     note:'Page layout, vector illustration, and commercial print production.' },
  { key:'dv', label:null,  name:'DaVinci',       note:'Professional color grading and film-look finishing for high-end video.' },
];

/* ── Single tool item ─────────────────────────────────── */
function ToolItem({ tool, active, onSelect }) {
  const [hov, setHov] = useState(false);
  const lifted = hov || active;

  return (
    <button
      type="button"
      onClick={() => onSelect(tool.key)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={tool.name}
      aria-pressed={active}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        background: 'none', border: 'none',
        padding: '8px 10px',
        cursor: 'pointer', userSelect: 'none',
        transform: lifted ? 'translateY(-6px) scale(1.06)' : 'translateY(0) scale(1)',
        transition: 'transform .25s cubic-bezier(.34,1.56,.64,1)',
        flexShrink: 0,
      }}
    >
      {/* Badge */}
      {tool.key === 'pr' ? (
        <PrBadge lifted={lifted} />
      ) : tool.key === 'cd' ? (
        <CoreldrawBadge />
      ) : tool.key === 'dv' ? (
        <DaVinciBadge />
      ) : (
        <CreamBadge label={tool.label} lifted={lifted} />
      )}

      {/* Name label */}
      <span style={{
        fontFamily: 'monospace',
        fontSize: 9, fontWeight: 700,
        letterSpacing: '.1em', textTransform: 'uppercase',
        color: lifted ? 'rgba(245,240,225,.9)' : 'rgba(245,240,225,.4)',
        transition: 'color .2s',
      }}>
        {tool.name}
      </span>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function SoftwareCtaDock({ onInquiry }) {
  const [active, setActive] = useState(null);
  const activeTool = TOOLS.find(t => t.key === active);

  const handleSelect = key => setActive(a => a === key ? null : key);
  const handleReset  = () => setActive(null);

  return (
    <section
      id="contact"
      className="mt-10"
      style={{ overflowX: 'clip' }}
    >
      {/* ── Header: glass pill centered + Reset right ── */}
      <div className="relative flex items-center justify-center mb-6">
        {/* Glass pill — centered */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          style={{
            background: 'rgba(255,255,255,.06)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,.12)',
            boxShadow: '0 2px 12px rgba(0,0,0,.3)',
          }}
        >
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: '#FF6B1A', display: 'inline-block',
            boxShadow: '0 0 8px rgba(255,107,26,.8)',
            flexShrink: 0,
          }}/>
          <span style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: '0.68rem', fontWeight: 800,
            letterSpacing: '.18em', textTransform: 'uppercase',
            color: 'rgba(245,240,225,.75)',
          }}>
            TOOLBOX
          </span>
        </div>

        {/* Reset — absolute right */}
        <button
          type="button"
          onClick={handleReset}
          style={{
            position: 'absolute', right: 0,
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: '0.68rem', fontWeight: 700,
            letterSpacing: '.06em',
            color: active ? 'rgba(245,240,225,.65)' : 'rgba(245,240,225,.2)',
            background: 'none', border: 'none',
            cursor: active ? 'pointer' : 'default',
            transition: 'color .2s',
            padding: '4px 2px',
          }}
          aria-label="Clear selection"
        >
          Reset ×
        </button>
      </div>

      {/* ── 7 icons in a centered row ── */}
      <div className="flex flex-wrap justify-center items-end gap-2 sm:gap-4">
        {TOOLS.map(tool => (
          <ToolItem
            key={tool.key}
            tool={tool}
            active={active === tool.key}
            onSelect={handleSelect}
          />
        ))}
      </div>

      {/* ── Active tool note ── */}
      <div
        className="min-h-[1.5em] text-center mt-3 px-4"
        aria-live="polite" aria-atomic="true"
      >
        {activeTool && (
          <p style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: '0.76rem', fontWeight: 500,
            color: 'rgba(245,240,225,.6)',
            letterSpacing: '.01em',
            animation: 'tmIn .15s ease both',
          }}>
            <style>{`@keyframes tmIn{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:translateY(0)}}`}</style>
            <span style={{ color:'#FF6B1A', marginRight: 6 }}>→</span>
            {activeTool.note}
          </p>
        )}
      </div>

      {/* ── Workflow line ── */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-3 mt-6"
        style={{ opacity: .6 }}
      >
        {[
          { t:'DESIGN',  c:'#FF6B1A' },
          { t:'•',       c:'rgba(255,107,26,.4)', sm:true },
          { t:'EDIT',    c:'#F5F0E1', bold:true },
          { t:'•',       c:'rgba(41,98,255,.4)',  sm:true },
          { t:'ANIMATE', c:'#2962FF' },
          { t:'•',       c:'rgba(255,107,26,.4)', sm:true },
          { t:'CREATE',  c:'#FF6B1A' },
        ].map((w,i) => (
          <span key={i} style={{
            fontFamily: w.sm ? undefined : "'Space Grotesk',sans-serif",
            fontWeight: w.sm ? undefined : (w.bold ? 900 : 800),
            fontStyle: w.bold ? 'italic' : undefined,
            fontSize: w.sm ? 10 : '0.72rem',
            letterSpacing: w.sm ? undefined : '.15em',
            textTransform: w.sm ? undefined : 'uppercase',
            color: w.c, lineHeight: 1,
          }}>
            {w.t}
          </span>
        ))}
      </div>

      {/* ── CTA + Cyclops ── */}
      <div className="mt-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
        <button
          onClick={onInquiry}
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
