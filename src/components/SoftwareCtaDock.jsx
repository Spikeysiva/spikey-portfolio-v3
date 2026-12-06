import CyclopsWaving from './svgs/CyclopsWaving';

const APPS = [
  { key: 'ps', label: 'Ps', title: 'Adobe Photoshop',    bg: '#001E36', color: '#31A8FF', border: '#31A8FF' },
  { key: 'ai', label: 'Ai', title: 'Adobe Illustrator',  bg: '#330000', color: '#FF9A00', border: '#FF9A00' },
  { key: 'ae', label: 'Ae', title: 'After Effects',       bg: '#00005B', color: '#9999FF', border: '#9999FF' },
  { key: 'pr', label: 'Pr', title: 'Premiere Pro',        bg: '#2D004D', color: '#EA77FF', border: '#EA77FF' },
  { key: 'dv', label: '◉',  title: 'DaVinci Resolve',    bg: '#181A20', color: '#FFFFFF', border: '#5D6475' },
  { key: 'bl', label: '✦',  title: 'Blender 3D',         bg: '#26160C', color: '#EA7600', border: '#EA7600' },
  { key: 'cc', label: '✂',  title: 'CapCut',             bg: '#F5F5F5', color: '#111111', border: '#CCCCCC' },
];

export default function SoftwareCtaDock({ onInquiry }) {
  return (
    <section
      id="contact"
      style={{
        background: '#181B24',
        border: '1.5px solid rgba(41,98,255,.2)',
        borderRadius: 28,
        padding: '20px 22px 28px',
        marginTop: 28,
        boxShadow: '0 20px 50px rgba(0,0,0,.45)',
      }}
    >
      {/* Software row — single no-wrap line on desktop */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        {/* Label pill */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'linear-gradient(90deg,#FF6B1A 0%,#FF8533 100%)',
          color: '#101218', padding: '8px 18px', borderRadius: 999,
          fontFamily: "'Space Grotesk',sans-serif",
          fontSize: '.8rem', fontWeight: 800, letterSpacing: '.06em',
          boxShadow: '0 4px 14px rgba(255,107,26,.3)', flexShrink: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#101218" strokeWidth="2.5" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 20h18M9 24h6M12 17v3"/>
          </svg>
          SOFTWARE
        </div>

        {/* 7 app icons — no-wrap single row */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          flexWrap: 'nowrap', overflowX: 'auto',
          scrollbarWidth: 'none', msOverflowStyle: 'none',
        }}>
          {APPS.map(app => (
            <div
              key={app.key}
              title={app.title}
              style={{
                width: 48, height: 48, borderRadius: 13, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 800, fontSize: '1rem',
                background: app.bg, color: app.color,
                border: `1.5px solid ${app.border}`,
                boxShadow: '0 6px 14px rgba(0,0,0,.35)',
                transition: 'transform .15s', cursor: 'default', userSelect: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) rotate(-3deg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            >{app.label}</div>
          ))}
        </div>
      </div>

      {/* CTA + Cyclops row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, gap: 16 }}>
        <button
          onClick={onInquiry}
          style={{
            flex: 1, maxWidth: 540,
            background: 'linear-gradient(90deg,#FF6B1A 0%,#FF8533 100%)',
            color: '#101218', border: 'none', borderRadius: 22,
            padding: '18px 26px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            cursor: 'pointer', textAlign: 'left',
            fontFamily: "'Space Grotesk',sans-serif",
            boxShadow: '0 10px 28px rgba(255,107,26,.3)',
            transition: 'transform .2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
        >
          <span style={{ fontWeight: 800, lineHeight: 1.15, fontSize: 'clamp(1.1rem,2.5vw,1.4rem)', color: '#101218' }}>
            Let's Create<br />Something <em>Amazing!</em>
          </span>
          <span style={{
            width: 42, height: 42, borderRadius: '50%',
            background: '#101218', color: '#FF6B1A',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem', fontWeight: 700, flexShrink: 0,
          }}>→</span>
        </button>

        <div style={{ marginTop: -16, marginBottom: -28 }}>
          <CyclopsWaving width={135} height={120} />
        </div>
      </div>
    </section>
  );
}
