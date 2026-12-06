import { useState } from 'react';

const SERVICES = [
  { id: 'logo',   glyph: '✏', label: 'Logo\nDesign',   title: 'Logo Design' },
  { id: 'brand',  glyph: '◈', label: 'Branding',       title: 'Branding' },
  { id: 'video',  glyph: '▶', label: 'Video\nEditing', title: 'Video Editing' },
  { id: 'anim',   glyph: '◉', label: '2D\nAnimation',  title: '2D Animation' },
  { id: 'pkg',    glyph: '⬡', label: 'Packaging',      title: 'Packaging' },
  { id: 'social', glyph: '⊞', label: 'Social\nMedia',  title: 'Social Media' },
];

export default function ServicesGrid() {
  const [sel, setSel] = useState('logo');

  return (
    <section id="services" className="relative mt-9">
      {/* Pill label */}
      <div
        className="sec-pill absolute left-1/2 -translate-x-1/2"
        style={{
          top: -16,
          background: '#D6E814', color: '#111209',
          boxShadow: '0 4px 14px rgba(0,0,0,.35)',
        }}
      >
        ◆ MY SERVICES ◆
      </div>

      {/* Gold container */}
      <div
        className="svc-6col rounded-[28px]"
        style={{
          background: 'linear-gradient(135deg,#F0C419 0%,#D9A711 55%,#B88A0A 100%)',
          padding: '28px 20px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(6,1fr)',
          gap: 12,
          boxShadow: '0 18px 40px rgba(0,0,0,.45)',
        }}
      >
        {SERVICES.map(svc => (
          <button
            key={svc.id}
            onClick={() => setSel(svc.id)}
            className={`svc-tile${sel === svc.id ? ' selected' : ''}`}
            aria-pressed={sel === svc.id}
            title={svc.title}
          >
            <span className="text-[1.5rem] mb-2 opacity-80">{svc.glyph}</span>
            <span className="font-sans font-bold text-[0.74rem] leading-tight whitespace-pre-line">
              {svc.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
