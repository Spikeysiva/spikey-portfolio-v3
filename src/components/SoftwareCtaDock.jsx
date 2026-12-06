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
      className="mt-7 rounded-[28px]"
      style={{
        background: 'rgba(78,82,28,.42)',
        border: '1.5px solid #6D7226',
        padding: '20px 22px 28px',
      }}
    >
      {/* Software row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div
          className="inline-flex items-center gap-2 font-sans font-extrabold text-[0.8rem] tracking-wide rounded-full px-4 py-2"
          style={{ background: '#EAB816', color: '#111209', boxShadow: '0 4px 14px rgba(234,184,22,.3)' }}
        >
          🖥️ SOFTWARE
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          {APPS.map(a => (
            <div
              key={a.key}
              title={a.title}
              className="app-icon font-sans font-extrabold"
              style={{ background: a.bg, color: a.color, border: `1.5px solid ${a.border}` }}
            >
              {a.label}
            </div>
          ))}
        </div>
      </div>

      {/* CTA + Cyclops row */}
      <div className="flex items-center justify-between gap-4 mt-5">
        <button
          onClick={onInquiry}
          className="flex-1 flex items-center justify-between rounded-[22px] transition-transform hover:-translate-y-0.5 font-sans"
          style={{
            maxWidth: 540,
            background: 'linear-gradient(90deg,#D5E713 0%,#E5F820 100%)',
            color: '#111209', border: 'none',
            padding: '18px 26px',
            cursor: 'pointer', textAlign: 'left',
            boxShadow: '0 10px 28px rgba(214,232,20,.25)',
          }}
        >
          <span className="font-extrabold leading-tight" style={{ fontSize: 'clamp(1.1rem,2.5vw,1.4rem)' }}>
            Let's Create<br />Something <em>Amazing!</em>
          </span>
          <span
            className="flex items-center justify-center rounded-full font-bold text-xl shrink-0"
            style={{ width: 42, height: 42, background: '#111209', color: '#D6E814' }}
          >→</span>
        </button>

        {/* Waving cyclops mascot */}
        <div style={{ marginTop: -16, marginBottom: -28 }}>
          <CyclopsWaving width={135} height={120} />
        </div>
      </div>
    </section>
  );
}
