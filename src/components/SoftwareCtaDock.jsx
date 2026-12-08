/**
 * SoftwareCtaDock — CTA banner + quote only.
 * Toolbox cards removed per design spec.
 */
import CyclopsWaving from './svgs/CyclopsWaving';

export default function SoftwareCtaDock({ onInquiry }) {
  return (
    <section id="contact" className="mt-10" style={{ overflowX: 'clip' }}>

      {/* ── CTA + Cyclops ── */}
      <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4">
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
          <span
            className="font-extrabold leading-tight"
            style={{ fontSize: 'clamp(1.05rem,2.5vw,1.4rem)', color: '#101218' }}
          >
            Let's Create<br />Something <em>Amazing!</em>
          </span>
          <span
            className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold shrink-0 ml-3"
            style={{ background: '#101218', color: '#FF6B1A' }}
          >→</span>
        </button>

        <div className="hidden sm:block" style={{ marginTop: -8, marginBottom: -20 }}>
          <CyclopsWaving width={120} height={108} />
        </div>
      </div>

      {/* ── Quote — placed below CTA banner ── */}
      <div
        className="mt-6 rounded-[clamp(14px,2vw,20px)]"
        style={{
          background: '#F3ECDA', color: '#101218',
          padding: 'clamp(14px,2.5vw,22px) clamp(16px,3vw,32px)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: 'clamp(10px,2vw,20px)',
          flexWrap: 'wrap',
          boxShadow: '0 12px 32px rgba(0,0,0,.4)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(8px,1.5vw,16px)' }}>
          <span style={{
            fontFamily: 'Georgia,serif',
            fontSize: 'clamp(1.8rem,4vw,2.8rem)',
            lineHeight: .7, fontWeight: 900, color: '#101218', flexShrink: 0,
          }}>"</span>
          <span style={{
            fontSize: 'clamp(.75rem,1.5vw,.88rem)',
            fontStyle: 'italic', fontWeight: 600,
            color: 'rgba(16,18,24,.82)',
          }}>
            "Every design has a story, even if not all of it can be read."
          </span>
        </div>
      </div>

    </section>
  );
}
