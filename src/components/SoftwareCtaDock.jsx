import { useState } from 'react';
import CyclopsWaving from './svgs/CyclopsWaving';

/* ── Tool data — Ps, Ae, Lr, Pr, Ai, CorelDRAW, DaVinci ─ */
const TOOLS = [
  {
    key: 'ps',
    badge: 'Ps',
    name: 'Photoshop',
    tag: 'Photo',
    accent: '#31A8FF',
    glow: 'rgba(49,168,255,.65)',
    note: 'Photo compositing, retouching & raster artwork for social, print, and web.',
  },
  {
    key: 'ae',
    badge: 'Ae',
    name: 'After Effects',
    tag: 'Motion',
    accent: '#9999FF',
    glow: 'rgba(153,153,255,.65)',
    note: 'Motion graphics, logo stings, animated infographics, and VFX compositing.',
  },
  {
    key: 'lr',
    badge: 'Lr',
    name: 'Lightroom',
    tag: 'Grade',
    accent: '#4FCCFF',
    glow: 'rgba(79,204,255,.6)',
    note: 'Non-destructive photo editing, batch processing, and professional color grading.',
  },
  {
    key: 'pr',
    badge: 'Pr',
    name: 'Premiere Pro',
    tag: 'Video',
    accent: '#EA77FF',
    glow: 'rgba(234,119,255,.65)',
    note: 'Primary video edit — multicam, color grades, pacing, music sync, delivery.',
  },
  {
    key: 'ai',
    badge: 'Ai',
    name: 'Illustrator',
    tag: 'Vector',
    accent: '#FF9A00',
    glow: 'rgba(255,154,0,.65)',
    note: 'All vector work — logo systems, icons, type, packaging, and print-ready exports.',
  },
  {
    key: 'cd',
    /* CorelDRAW hot-air balloon as SVG inline badge */
    badge: null,
    svgBadge: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        {/* balloon body */}
        <ellipse cx="13" cy="11" rx="8" ry="9" fill="#FF6B1A" opacity=".9"/>
        {/* highlight */}
        <ellipse cx="10.5" cy="8" rx="2.5" ry="3.5" fill="white" opacity=".25"/>
        {/* basket */}
        <rect x="10" y="19" width="6" height="4" rx="1.5" fill="#CC4A00"/>
        {/* rope left */}
        <line x1="10" y1="19" x2="8" y2="20" stroke="#CC4A00" strokeWidth="1" strokeLinecap="round"/>
        {/* rope right */}
        <line x1="16" y1="19" x2="18" y2="20" stroke="#CC4A00" strokeWidth="1" strokeLinecap="round"/>
      </svg>
    ),
    name: 'CorelDRAW',
    tag: 'Layout',
    accent: '#FF6B1A',
    glow: 'rgba(255,107,26,.65)',
    note: 'Page layout, vector illustration, and commercial print production.',
  },
  {
    key: 'dv',
    /* DaVinci aperture as SVG inline badge */
    badge: null,
    svgBadge: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
        {/* outer circle */}
        <circle cx="13" cy="13" r="11" stroke="#5D8AFF" strokeWidth="1.5" opacity=".8"/>
        {/* aperture blades — 6 petal shapes */}
        {[0,60,120,180,240,300].map((deg, i) => {
          const r = deg * Math.PI / 180;
          const x = 13 + 5 * Math.cos(r);
          const y = 13 + 5 * Math.sin(r);
          return (
            <ellipse key={i} cx={x} cy={y} rx="2.8" ry="1.4"
              fill="#5D8AFF" opacity="0.7"
              transform={`rotate(${deg} ${x} ${y})`}/>
          );
        })}
        {/* center dot */}
        <circle cx="13" cy="13" r="2.5" fill="#5D8AFF"/>
      </svg>
    ),
    name: 'DaVinci',
    tag: 'Color',
    accent: '#5D8AFF',
    glow: 'rgba(93,138,255,.65)',
    note: 'Professional color grading and film-look finishing for high-end video projects.',
  },
];

/* ── Single icon item ─────────────────────────────────── */
function ToolItem({ tool, active, onSelect }) {
  const [hov, setHov] = useState(false);
  const lifted = hov || active;
  const glowOrange = active ? 'rgba(255,107,26,.55)' : 'rgba(255,107,26,.0)';
  const glowCobalt = active ? 'rgba(41,98,255,.45)' : 'rgba(41,98,255,.0)';

  return (
    <button
      type="button"
      onClick={() => onSelect(tool.key)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={tool.name}
      aria-pressed={active}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        padding: '10px 12px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        userSelect: 'none',
        transform: lifted ? 'translateY(-6px) scale(1.08)' : 'translateY(0) scale(1)',
        transition: 'transform .25s cubic-bezier(.34,1.56,.64,1)',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {/* Icon circle */}
      <div style={{
        width: 54, height: 54, borderRadius: '50%',
        background: lifted
          ? `radial-gradient(circle at 40% 36%, rgba(255,255,255,.12), transparent 70%), rgba(255,255,255,.04)`
          : 'rgba(255,255,255,.04)',
        border: `1.5px solid ${lifted ? tool.accent : 'rgba(255,255,255,.12)'}`,
        boxShadow: lifted
          ? `0 0 0 3px ${tool.glow}, 0 0 20px ${tool.glow}, 0 8px 24px rgba(0,0,0,.5)`
          : '0 4px 14px rgba(0,0,0,.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'border-color .25s, box-shadow .25s, background .25s',
      }}>
        {tool.badge ? (
          <span style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontWeight: 900, fontSize: 18,
            color: lifted ? tool.accent : 'rgba(245,240,225,.75)',
            transition: 'color .2s',
            letterSpacing: '-0.5px',
          }}>
            {tool.badge}
          </span>
        ) : tool.svgBadge}
      </div>

      {/* Name */}
      <span style={{
        fontFamily: 'monospace',
        fontSize: 9, fontWeight: 700,
        letterSpacing: '.1em', textTransform: 'uppercase',
        color: lifted ? tool.accent : 'rgba(245,240,225,.45)',
        transition: 'color .2s',
      }}>
        {tool.name}
      </span>

      {/* Active underline dot */}
      {active && (
        <div style={{
          position: 'absolute', bottom: 2, left: '50%',
          transform: 'translateX(-50%)',
          width: 4, height: 4, borderRadius: '50%',
          background: tool.accent,
          boxShadow: `0 0 8px ${tool.glow}`,
        }} />
      )}
    </button>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function SoftwareCtaDock({ onInquiry }) {
  const [active, setActive] = useState(null);
  const activeTool = TOOLS.find(t => t.key === active);

  const handleSelect = (key) => setActive(a => a === key ? null : key);
  const handleReset  = () => setActive(null);

  return (
    <section
      id="contact"
      className="mt-10"
      /* overflow-x:clip prevents icon glow from causing horizontal scroll */
      style={{ overflowX: 'clip' }}
    >
      {/* ── Toolbox heading row — open on canvas, no outer box ── */}
      <div className="flex items-center justify-between gap-3 mb-5 px-1">
        <div className="flex items-center gap-3">
          {/* Orange dot pill */}
          <div className="inline-flex items-center gap-1.5">
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#FF6B1A', display: 'inline-block',
              boxShadow: '0 0 8px rgba(255,107,26,.8)',
            }} />
            <span style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '0.65rem', fontWeight: 800,
              letterSpacing: '.18em', textTransform: 'uppercase',
              color: 'rgba(245,240,225,.5)',
            }}>
              TOOLBOX
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(0.9rem,2vw,1.15rem)',
            color: '#F5F0E1',
            letterSpacing: '-0.01em',
          }}>
            My Creative Toolbox
          </h2>
        </div>

        {/* Reset — no box, clean text link */}
        <button
          type="button"
          onClick={handleReset}
          style={{
            fontFamily: "'Space Grotesk',sans-serif",
            fontSize: '0.68rem', fontWeight: 700,
            letterSpacing: '.06em', textTransform: 'uppercase',
            color: active ? '#FF8533' : 'rgba(245,240,225,.22)',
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

      {/* ── 7 icon items — centered, wrap/scroll on mobile ── */}
      <div
        className="flex justify-center flex-wrap gap-1 sm:gap-2"
        style={{
          /* Allow natural wrapping; overflow-x:clip on section handles page scroll */
        }}
      >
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
        className="min-h-[1.5em] text-center mt-2 px-2"
        aria-live="polite" aria-atomic="true"
      >
        {activeTool && (
          <p
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '0.76rem', fontWeight: 500,
              color: activeTool.accent,
              letterSpacing: '.01em',
              animation: 'tmToolIn .16s ease both',
            }}
          >
            <style>{`@keyframes tmToolIn{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:translateY(0)}}`}</style>
            <span style={{ color: 'rgba(245,240,225,.4)', marginRight: 6 }}>→</span>
            {activeTool.note}
          </p>
        )}
      </div>

      {/* ── Workflow line — centered, no box ── */}
      <div
        className="flex items-center justify-center gap-2 sm:gap-3 mt-5"
        style={{ opacity: 0.6 }}
      >
        {[
          { label: 'DESIGN',  accent: '#FF6B1A' },
          { label: '•',       accent: 'rgba(255,107,26,.4)', dot: true },
          { label: 'EDIT',    accent: '#F5F0E1' },
          { label: '•',       accent: 'rgba(41,98,255,.4)',  dot: true },
          { label: 'ANIMATE', accent: '#2962FF' },
          { label: '•',       accent: 'rgba(255,107,26,.4)', dot: true },
          { label: 'CREATE',  accent: '#FF6B1A' },
        ].map((w, i) => (
          <span key={i} style={{
            fontFamily: w.dot ? undefined : "'Space Grotesk',sans-serif",
            fontWeight: w.dot ? undefined : 800,
            fontSize: w.dot ? 10 : '0.72rem',
            letterSpacing: w.dot ? undefined : '.15em',
            textTransform: w.dot ? undefined : 'uppercase',
            color: w.accent,
            lineHeight: 1,
          }}>
            {w.label}
          </span>
        ))}
      </div>

      {/* ── CTA + Cyclops ─────────────────────────────── */}
      <div className="mt-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
        <button
          onClick={onInquiry}
          className="w-full sm:flex-1 sm:max-w-[540px] rounded-[22px] flex items-center justify-between cursor-pointer text-left transition-transform duration-200 hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(90deg,#FF6B1A 0%,#FF8533 100%)',
            color: '#101218', border: 'none',
            padding: '18px 22px',
            boxShadow: '0 10px 28px rgba(255,107,26,.3)',
            fontFamily: "'Space Grotesk',sans-serif",
          }}
        >
          <span className="font-extrabold leading-tight"
            style={{ fontSize: 'clamp(1.05rem,2.5vw,1.4rem)', color: '#101218' }}>
            Let's Create<br />Something <em>Amazing!</em>
          </span>
          <span className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold shrink-0 ml-3"
            style={{ background: '#101218', color: '#FF6B1A' }}>→</span>
        </button>

        <div className="hidden sm:block" style={{ marginTop: -8, marginBottom: -20 }}>
          <CyclopsWaving width={120} height={108} />
        </div>
      </div>
    </section>
  );
}
