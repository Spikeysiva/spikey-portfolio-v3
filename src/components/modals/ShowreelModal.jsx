import ModalBase from './ModalBase';

export default function ShowreelModal({ open, onClose }) {
  return (
    <ModalBase open={open} onClose={onClose} maxWidth={860}>
      {/* Badge + heading */}
      <div className="mb-5">
        <span
          className="inline-flex items-center gap-2 font-sans font-extrabold text-[0.72rem] tracking-widest rounded-full px-4 py-1 mb-3"
          style={{ background: '#EAB816', color: '#111209' }}
        >▶ SHOWREEL 2026</span>
        <h2
          className="font-pixel"
          style={{ fontSize: 'clamp(1.4rem,3vw,2rem)', color: '#F5F2E6', letterSpacing: '-0.02em', marginTop: 10 }}
        >STUDIO SHOWREEL</h2>
        <p className="font-mono text-[0.74rem] tracking-wide mt-1.5" style={{ color: '#B4B88E' }}>
          A 90-second reel — branding, motion, edits, and animation from 2024–2026.
        </p>
      </div>

      {/* 16:9 iframe */}
      <div
        className="relative rounded-[18px] overflow-hidden"
        style={{
          paddingBottom: '56.25%', height: 0,
          background: '#12130A',
          border: '1.5px solid #4E521C',
        }}
      >
        {open && (
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1"
            title="SPIKEY® Studio Showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
          />
        )}
      </div>

      {/* Meta chips */}
      <div className="flex gap-3 mt-4 flex-wrap">
        {[['Duration','1:32'], ['Year','2026'], ['Tools','Pr · Ae · DaVinci'], ['Music','Original']].map(([k, v]) => (
          <div
            key={k}
            className="font-mono text-[0.72rem] rounded-xl px-3.5 py-2"
            style={{ background: 'rgba(78,82,28,.5)' }}
          >
            <span style={{ color: '#B4B88E' }}>{k} </span>
            <span className="font-bold" style={{ color: '#F5F2E6' }}>{v}</span>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex gap-3 mt-5 flex-wrap">
        <a
          href="mailto:hello@spikeysiva.com"
          className="inline-flex items-center gap-2 font-sans font-bold text-[0.88rem] no-underline rounded-full px-7 py-3 transition-transform hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(90deg,#D5E713 0%,#E5F820 100%)',
            color: '#111209',
            boxShadow: '0 8px 24px rgba(214,232,20,.25)',
          }}
        >HIRE FOR VIDEO ↗</a>
        <button
          onClick={onClose}
          className="font-sans font-semibold text-[0.85rem] rounded-full px-6 py-3"
          style={{ background: 'transparent', color: '#B4B88E', border: '1px solid #4E521C', cursor: 'pointer' }}
        >Close</button>
      </div>
    </ModalBase>
  );
}
