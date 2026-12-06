import ModalBase from './ModalBase';

const DELIVERABLES = [
  'Full brand identity system',
  'Custom logotype & variations',
  'Colour palette + typography',
  'Social media templates',
  'Style guide document',
  'Print-ready master files',
];

export default function CaseStudyModal({ open, onClose, project, onInquiry }) {
  if (!project) return null;

  return (
    <ModalBase open={open} onClose={onClose} maxWidth={700}>
      {/* Hero art */}
      <div
        className="relative rounded-[20px] mb-6 flex items-center justify-center overflow-hidden"
        style={{
          height: 220,
          background: project.bgCss,
          border: `2px solid ${project.borderColor}`,
          boxShadow: `0 0 30px ${project.borderColor}33`,
        }}
      >
        <span style={{ fontSize: '5rem', color: 'rgba(255,255,255,.22)', userSelect: 'none' }}>{project.glyph}</span>

        {/* Play overlay for video cards */}
        {project.hasPlayBadge && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="flex items-center justify-center rounded-full font-black text-2xl"
              style={{ width: 72, height: 72, background: 'rgba(214,232,20,.9)', color: '#111209', boxShadow: '0 0 30px rgba(214,232,20,.6)' }}
            >▶</div>
          </div>
        )}

        {/* Type + year badge */}
        <div
          className="absolute top-3.5 left-3.5 flex gap-3 font-mono text-[0.65rem] rounded-full px-3.5 py-1.5"
          style={{ background: 'rgba(17,18,9,.75)', backdropFilter: 'blur(4px)' }}
        >
          <span style={{ color: '#D6E814' }}>{project.type.toUpperCase()}</span>
          <span style={{ color: '#B4B88E' }}>{project.year}</span>
        </div>
      </div>

      {/* Title + subtitle */}
      <h2
        className="font-pixel"
        style={{ fontSize: 'clamp(1.3rem,3vw,1.9rem)', color: '#F5F2E6', letterSpacing: '-0.02em', marginBottom: 4 }}
      >{project.title.toUpperCase()}</h2>
      <p className="font-mono text-[0.74rem] tracking-wide mb-3.5" style={{ color: '#EAB816' }}>{project.subtitle}</p>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap mb-4">
        {project.tags.map(t => (
          <span
            key={t}
            className="font-mono text-[0.65rem] rounded-full px-3 py-1"
            style={{ background: 'rgba(78,82,28,.6)', color: '#B4B88E', border: '1px solid rgba(214,232,20,.15)' }}
          >{t}</span>
        ))}
      </div>

      {/* Description */}
      <p className="font-sans text-[0.88rem] leading-relaxed mb-6" style={{ color: 'rgba(245,242,230,.82)', maxWidth: '56ch' }}>
        {project.description}
      </p>

      {/* Divider */}
      <div className="mb-5" style={{ height: 1, background: 'rgba(78,82,28,.6)' }} />

      {/* Deliverables */}
      <h3 className="font-sans font-bold text-[0.78rem] tracking-widest uppercase mb-3" style={{ color: '#EAB816' }}>
        Deliverables
      </h3>
      <div className="grid gap-2 mb-6" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {DELIVERABLES.map(d => (
          <div
            key={d}
            className="font-mono text-[0.75rem] rounded-xl px-3.5 py-2.5"
            style={{
              background: 'rgba(78,82,28,.4)',
              color: 'rgba(245,242,230,.75)',
              borderLeft: '2px solid #D6E814',
            }}
          >{d}</div>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={() => { onClose(); onInquiry(); }}
          className="font-sans font-bold text-[0.88rem] rounded-full px-7 py-3 transition-transform hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(90deg,#D5E713 0%,#E5F820 100%)',
            color: '#111209', border: 'none', cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(214,232,20,.25)',
          }}
        >START A SIMILAR PROJECT →</button>
        <button
          onClick={onClose}
          className="font-sans font-semibold text-[0.85rem] rounded-full px-6 py-3"
          style={{ background: 'transparent', color: '#B4B88E', border: '1px solid #4E521C', cursor: 'pointer' }}
        >Close</button>
      </div>
    </ModalBase>
  );
}
