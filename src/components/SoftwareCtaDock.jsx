import CyclopsWaving from './svgs/CyclopsWaving';

const APPS = [
  { key: 'ps', label: 'Ps', title: 'Adobe Photoshop',   bg: '#001E36', color: '#31A8FF', border: '#31A8FF' },
  { key: 'ai', label: 'Ai', title: 'Adobe Illustrator', bg: '#330000', color: '#FF9A00', border: '#FF9A00' },
  { key: 'ae', label: 'Ae', title: 'After Effects',      bg: '#00005B', color: '#9999FF', border: '#9999FF' },
  { key: 'pr', label: 'Pr', title: 'Premiere Pro',       bg: '#2D004D', color: '#EA77FF', border: '#EA77FF' },
  { key: 'dv', label: '◉',  title: 'DaVinci Resolve',   bg: '#181A20', color: '#FFFFFF', border: '#5D6475' },
  { key: 'bl', label: '✦',  title: 'Blender 3D',        bg: '#26160C', color: '#EA7600', border: '#EA7600' },
  { key: 'cc', label: '✂',  title: 'CapCut',            bg: '#F5F5F5', color: '#111111', border: '#CCCCCC' },
];

export default function SoftwareCtaDock({ onInquiry }) {
  return (
    <section
      id="contact"
      className="mt-7 rounded-[28px]"
      style={{
        background: '#181B24',
        border: '1.5px solid rgba(41,98,255,.2)',
        padding: '20px 22px 28px',
        boxShadow: '0 20px 50px rgba(0,0,0,.45)',
      }}
    >
      {/* SOFTWARE label + icon row
          On mobile: label above, icons wrap into 2 rows.
          On sm+: single no-wrap horizontal row with overflow scroll. */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        {/* Label pill */}
        <div className="inline-flex items-center gap-2 self-start shrink-0 rounded-full px-[18px] py-2 text-[.8rem] font-extrabold tracking-[.06em] text-[#101218] cursor-default"
          style={{ background:'linear-gradient(90deg,#FF6B1A 0%,#FF8533 100%)', boxShadow:'0 4px 14px rgba(255,107,26,.3)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#101218" strokeWidth="2.5" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="13" rx="2"/><path d="M3 20h18M9 24h6M12 17v3"/>
          </svg>
          SOFTWARE
        </div>

        {/* 7 app icons
            Mobile: wraps into 2 rows (flex-wrap)
            sm+: single scrollable no-wrap row */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap sm:flex-nowrap sm:overflow-x-auto"
          style={{ scrollbarWidth:'none', msOverflowStyle:'none' }}>
          {APPS.map(app => (
            <div
              key={app.key}
              title={app.title}
              className="flex items-center justify-center rounded-[13px] shrink-0 font-extrabold text-base cursor-default select-none transition-transform duration-150"
              style={{
                width: 46, height: 46,
                background: app.bg, color: app.color,
                border: `1.5px solid ${app.border}`,
                boxShadow: '0 6px 14px rgba(0,0,0,.35)',
                fontFamily: "'Space Grotesk',sans-serif",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) rotate(-3deg)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            >{app.label}</div>
          ))}
        </div>
      </div>

      {/* CTA + Cyclops
          Mobile: stacked (column), Cyclops hidden on very small screens.
          sm+: side-by-side row. */}
      <div className="mt-5 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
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

        {/* Cyclops hidden on xs, visible from sm */}
        <div className="hidden sm:block" style={{ marginTop: -16, marginBottom: -28 }}>
          <CyclopsWaving width={120} height={108} />
        </div>
      </div>
    </section>
  );
}
