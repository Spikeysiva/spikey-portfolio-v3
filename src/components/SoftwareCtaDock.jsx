import { useState } from 'react';
import CyclopsWaving from './svgs/CyclopsWaving';

/* ── Tool data ─────────────────────────────────────────── */
const TOOLS = [
  {
    key: 'ps',
    badge: 'Ps', name: 'Photoshop',   tag: 'Photo',
    bg: 'linear-gradient(145deg,#001E36 0%,#003260 100%)',
    accent: '#31A8FF', glow: 'rgba(49,168,255,.55)',
    tilt: -3,
    note: 'Photo compositing, retouching & raster artwork for social, print, and web.',
  },
  {
    key: 'ai',
    badge: 'Ai', name: 'Illustrator', tag: 'Vector',
    bg: 'linear-gradient(145deg,#330000 0%,#5A1A00 100%)',
    accent: '#FF9A00', glow: 'rgba(255,154,0,.55)',
    tilt: 2,
    note: 'All vector work — logo systems, icons, type, packaging artwork, and print-ready exports.',
  },
  {
    key: 'ae',
    badge: 'Ae', name: 'After Effects', tag: 'Motion',
    bg: 'linear-gradient(145deg,#00005B 0%,#1A006E 100%)',
    accent: '#9999FF', glow: 'rgba(153,153,255,.55)',
    tilt: -2,
    note: 'Motion graphics, logo stings, animated infographics, and VFX compositing.',
  },
  {
    key: 'pr',
    badge: 'Pr', name: 'Premiere Pro', tag: 'Video Edit',
    bg: 'linear-gradient(145deg,#2D004D 0%,#4A0075 100%)',
    accent: '#EA77FF', glow: 'rgba(234,119,255,.55)',
    tilt: 3,
    note: 'Primary video edit — multicam, color grades, pacing, music sync, delivery.',
  },
  {
    key: 'dv',
    badge: '◉', name: 'DaVinci',       tag: 'Color',
    bg: 'linear-gradient(145deg,#111318 0%,#1E2130 100%)',
    accent: '#5D8AFF', glow: 'rgba(93,138,255,.5)',
    tilt: -1,
    note: 'Professional color grading and film-look finishing for high-end video projects.',
  },
  {
    key: 'bl',
    badge: '✦', name: 'Blender',       tag: '3D',
    bg: 'linear-gradient(145deg,#26160C 0%,#3D2000 100%)',
    accent: '#EA7600', glow: 'rgba(234,118,0,.55)',
    tilt: 2,
    note: '3D modelling, mockup renders, and product visualization for packaging and brand work.',
  },
  {
    key: 'cc',
    badge: '✂', name: 'CapCut',        tag: 'Reels',
    bg: 'linear-gradient(145deg,#1A1A1A 0%,#2E2E2E 100%)',
    accent: '#FFFFFF', glow: 'rgba(255,255,255,.35)',
    tilt: -3,
    note: 'Fast-cut social Reels — hook edits, trending sounds, text overlays, quick exports.',
  },
];

/* ── Single mini-card ─────────────────────────────────── */
function ToolCard({ tool, active, onSelect }) {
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
        /* tilted base + lift on hover/active */
        transform: lifted
          ? `rotate(0deg) translateY(-6px) scale(1.04)`
          : `rotate(${tool.tilt}deg) translateY(0) scale(1)`,
        transition: 'transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s, border-color .25s',
        /* sizing */
        width: 115, minHeight: 138, flexShrink: 0,
        borderRadius: 16,
        background: tool.bg,
        border: `1.5px solid ${lifted ? tool.accent : 'rgba(255,255,255,.1)'}`,
        boxShadow: lifted
          ? `0 0 0 2px ${tool.glow}, 0 12px 32px rgba(0,0,0,.55)`
          : '0 6px 18px rgba(0,0,0,.45)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 7,
        cursor: 'pointer',
        userSelect: 'none',
        padding: '12px 8px',
        backdropFilter: lifted ? 'blur(2px)' : 'none',
        zIndex: lifted ? 10 : 1,
        position: 'relative',
      }}
    >
      {/* App badge */}
      <div style={{
        width: 46, height: 46, borderRadius: 12,
        background: 'rgba(0,0,0,.35)',
        border: `1.5px solid ${tool.accent}66`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'Space Grotesk',sans-serif",
        fontWeight: 900, fontSize: 18,
        color: tool.accent,
        boxShadow: lifted ? `0 0 14px ${tool.glow}` : 'none',
        transition: 'box-shadow .25s',
      }}>
        {tool.badge}
      </div>

      {/* Name */}
      <span style={{
        fontFamily: "'Space Grotesk',sans-serif",
        fontWeight: 700, fontSize: 11,
        color: '#F5F0E1', letterSpacing: '.03em',
        textAlign: 'center', lineHeight: 1.2,
      }}>
        {tool.name}
      </span>

      {/* Tag pill */}
      <span style={{
        fontFamily: 'monospace',
        fontSize: 9, fontWeight: 700,
        letterSpacing: '.1em', textTransform: 'uppercase',
        color: tool.accent,
        background: `${tool.accent}18`,
        border: `1px solid ${tool.accent}44`,
        borderRadius: 999, padding: '2px 8px',
      }}>
        {tool.tag}
      </span>

      {/* Active indicator dot */}
      {active && (
        <div style={{
          position: 'absolute', bottom: 6, left: '50%',
          transform: 'translateX(-50%)',
          width: 5, height: 5, borderRadius: '50%',
          background: tool.accent,
          boxShadow: `0 0 8px ${tool.glow}`,
        }} />
      )}
    </button>
  );
}

/* ── Workflow strip word ─────────────────────────────────*/
function WFWord({ label, accent }) {
  return (
    <span style={{
      fontFamily: "'Space Grotesk',sans-serif",
      fontWeight: 800, fontSize: '0.72rem',
      letterSpacing: '.15em', textTransform: 'uppercase',
      color: accent,
    }}>
      {label}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function SoftwareCtaDock({ onInquiry }) {
  const [active, setActive] = useState(null);

  const activeTool = TOOLS.find(t => t.key === active);

  const handleSelect = (key) => setActive(a => a === key ? null : key);
  const handleReset  = () => setActive(null);

  return (
    <section id="contact" className="mt-7">

      {/* ── Toolbox card ─────────────────────────────── */}
      <div
        className="rounded-[24px] overflow-visible"
        style={{
          background: 'rgba(14,17,27,.78)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,.08)',
          boxShadow: [
            'inset 8px 0 50px rgba(255,107,26,.05)',
            'inset -8px 0 50px rgba(41,98,255,.05)',
            'inset 0 1px 0 rgba(255,255,255,.05)',
            '0 20px 50px rgba(0,0,0,.55)',
          ].join(', '),
          padding: '0 0 20px',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4">
          <div className="flex items-center gap-3">
            {/* Orange dot badge */}
            <div className="inline-flex items-center gap-1.5">
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF6B1A', display: 'inline-block', boxShadow: '0 0 8px rgba(255,107,26,.7)' }} />
              <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize: '0.65rem', fontWeight: 800, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(245,240,225,.5)' }}>
                TOOLBOX
              </span>
            </div>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight: 800, fontSize: 'clamp(0.85rem,2vw,1.1rem)', color: '#F5F0E1', letterSpacing: '-0.01em' }}>
              My Creative Toolbox
            </h2>
          </div>

          {/* Reset button */}
          <button
            type="button"
            onClick={handleReset}
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '0.68rem', fontWeight: 700,
              letterSpacing: '.06em', textTransform: 'uppercase',
              color: active ? '#FF8533' : 'rgba(245,240,225,.3)',
              background: 'none', border: 'none',
              cursor: active ? 'pointer' : 'default',
              transition: 'color .2s',
              padding: '4px 8px',
              borderRadius: 8,
            }}
            aria-label="Clear selection"
          >
            Reset ✕
          </button>
        </div>

        {/* Cards row — horizontal scroll on mobile, flex-wrap on sm+ */}
        <div
          className="flex gap-3 px-4 overflow-x-auto sm:overflow-x-visible sm:flex-wrap sm:justify-center"
          style={{
            scrollbarWidth: 'none', msOverflowStyle: 'none',
            paddingBottom: 8, paddingTop: 4,
            /* Extra horizontal padding so tilted cards aren't edge-clipped */
            paddingLeft: 16, paddingRight: 16,
          }}
        >
          {TOOLS.map(tool => (
            <ToolCard
              key={tool.key}
              tool={tool}
              active={active === tool.key}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {/* Active tool note */}
        <div
          className="min-h-[1.6em] text-center px-5 mt-1"
          aria-live="polite" aria-atomic="true"
        >
          {activeTool && (
            <p style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '0.78rem', fontWeight: 500,
              color: activeTool.accent,
              animation: 'tmToolIn .18s ease both',
              letterSpacing: '.01em',
            }}>
              <style>{`@keyframes tmToolIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}`}</style>
              <span style={{ color: 'rgba(245,240,225,.5)', marginRight: 6 }}>→</span>
              {activeTool.note}
            </p>
          )}
        </div>

        {/* Workflow strip */}
        <div
          className="flex items-center justify-center gap-3 px-5 mt-3"
          style={{ opacity: .65 }}
        >
          <WFWord label="Design"  accent="#FF6B1A" />
          <span style={{ color: 'rgba(255,107,26,.4)', fontSize: 10 }}>•</span>
          <WFWord label="Edit"    accent="#F5F0E1" />
          <span style={{ color: 'rgba(41,98,255,.4)', fontSize: 10 }}>•</span>
          <WFWord label="Animate" accent="#2962FF" />
          <span style={{ color: 'rgba(255,107,26,.4)', fontSize: 10 }}>•</span>
          <WFWord label="Create"  accent="#FF6B1A" />
        </div>
      </div>

      {/* ── CTA + Cyclops ─────────────────────────────── */}
      <div className="mt-4 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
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
