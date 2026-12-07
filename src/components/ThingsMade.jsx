import { useState, useCallback } from 'react';

/* ─────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────── */
const CATEGORIES = [
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

const PROJECTS_BY_CAT = {
  'Logo Design': [
    { title: 'SPICE ROUTE MARK',   cat: 'LOGO DESIGN',      summary: 'A minimal geometric wordmark built on grid principles for a Chennai-based artisan brand.', tags: ['Mark System','Grid Construction','Colour Token'], art: 'geo', accent: '#FF6B1A' },
    { title: 'CIRCUIT STUDIO ID',  cat: 'LOGO DESIGN',      summary: 'Dark-mode icon-first identity for a Chennai dev studio — monogram, motion variant, favicon.', tags: ['Monogram','Dark Mode','Motion Variant'],            art: 'circuit', accent: '#2962FF' },
    { title: 'POP BLOOM IDENTITY', cat: 'LOGO DESIGN',      summary: 'Hand-lettered logo with ink-stroke petals for an independent florist pop-up brand.',          tags: ['Hand-Lettered','Petal Motif','Ink Stroke'],          art: 'bloom', accent: '#FF6B1A' },
    { title: 'NEON GRID LOGOTYPE', cat: 'LOGO DESIGN',      summary: 'High-contrast neon typographic mark for a streetwear label — custom bezier letterforms.',       tags: ['Custom Type','Neon Palette','Streetwear'],           art: 'neon', accent: '#2962FF' },
  ],
  'Brand Identity': [
    { title: 'NEON MARKET CO.',    cat: 'BRANDING & IDENTITY', summary: 'Full Y2K-revival streetwear brand — logotype, colour palette, pattern library, social kit.', tags: ['Logo System','Color Palette','Pattern Library','Social Kit'], art: 'neon', accent: '#FF1E8E' },
    { title: 'SPIKEY® STUDIO',     cat: 'BRANDING & IDENTITY', summary: 'Personal studio brand built on orange/cobalt depth — glassmorphism system + motion guide.',  tags: ['Glass System','Motion Guide','Typography'],              art: 'circuit', accent: '#FF6B1A' },
    { title: 'DRIFT SKATE BRAND',  cat: 'BRANDING & IDENTITY', summary: 'Raw concrete-and-chrome identity for a skate collective — includes apparel, zine, stickers.',  tags: ['Zine','Apparel','Sticker Sheet'],                        art: 'geo', accent: '#2962FF' },
    { title: 'BLOOM TEA IDENTITY', cat: 'BRANDING & IDENTITY', summary: 'Soft-luxe tea brand with botanical illustrations, foil stamp guide, and packaging system.',    tags: ['Botanical Illus.','Foil Stamp','Packaging'],             art: 'bloom', accent: '#FF6B1A' },
  ],
  'Video Editing': [
    { title: 'SPIKEY MOTION REEL', cat: 'VIDEO EDITING',  summary: '90-second showreel — kinetic typography, frame cuts, custom motion graphics, original score.', tags: ['Premiere Pro','After Effects','Motion Graphics','Score'], art: 'reel', accent: '#FF6B1A' },
    { title: 'BRAND LAUNCH FILM',  cat: 'VIDEO EDITING',  summary: 'Product launch film with color-graded footage, branded lower-thirds, and CTA end cards.',        tags: ['Color Grade','Lower-Thirds','CTA Cards'],                art: 'reel', accent: '#2962FF' },
    { title: 'SOCIAL CUT SERIES',  cat: 'VIDEO EDITING',  summary: 'Six-part vertical series for Instagram Reels — hook-first cuts, text overlays, music sync.',      tags: ['Reels','Hook Cuts','Music Sync'],                        art: 'circuit', accent: '#FF6B1A' },
    { title: 'EVENT HIGHLIGHT',    cat: 'VIDEO EDITING',  summary: 'Single-day event into a 3-minute cinematic recap — multicam, graded, branded graphics.',          tags: ['Multicam','Grading','Branded Graphics'],                 art: 'geo', accent: '#2962FF' },
  ],
  '2D Animation': [
    { title: 'EXPLAINER LOOP',     cat: '2D ANIMATION',  summary: 'Kinetic explainer for a fintech app — 60-second looping animation with icon transitions.',          tags: ['Icon Motion','Loop','Fintech'],      art: 'reel', accent: '#2962FF' },
    { title: 'CHARACTER INTRO',    cat: '2D ANIMATION',  summary: 'Mascot walk-on animation for a games brand — idle loop, blink, wave, and jump cycles.',             tags: ['Idle Loop','Character Rig','Cycles'], art: 'bloom', accent: '#FF6B1A' },
    { title: 'LOGO STING',         cat: '2D ANIMATION',  summary: 'Three-second logo reveal built in After Effects — particle build, type draw, flare finish.',        tags: ['Logo Reveal','Particles','Type Draw'], art: 'neon', accent: '#FF6B1A' },
    { title: 'SOCIAL MOTION KIT',  cat: '2D ANIMATION',  summary: '20-asset motion kit: animated story frames, reaction stickers, looping background tiles.',          tags: ['Story Frames','Stickers','Tiles'],    art: 'circuit', accent: '#2962FF' },
  ],
  'Illustration': [
    { title: 'EDITORIAL SPREAD',   cat: 'ILLUSTRATION',  summary: 'Full-bleed editorial illustrations for a Chennai culture magazine — ink + digital hybrid.',          tags: ['Editorial','Ink Hybrid','Full-Bleed'], art: 'bloom', accent: '#FF6B1A' },
    { title: 'CHARACTER SET',      cat: 'ILLUSTRATION',  summary: 'Five-character cast for a children\'s book dummy — expressive line work, flat colour guide.',        tags: ['Character Design','Flat Colour','Line Art'], art: 'geo', accent: '#2962FF' },
    { title: 'POSTER SERIES',      cat: 'ILLUSTRATION',  summary: 'Acid-lime and obsidian 12-piece series for underground music collective.',                           tags: ['Poster','Typography','Print'],        art: 'neon', accent: '#FF6B1A' },
    { title: 'ICON SYSTEM',        cat: 'ILLUSTRATION',  summary: '48-icon set for a productivity app — dual-weight strokes, filled/outlined, dark & light.',          tags: ['Icon Set','Dual Weight','App UI'],    art: 'circuit', accent: '#2962FF' },
  ],
  'Packaging Design': [
    { title: 'SPICE ROUTE BOX',    cat: 'PACKAGING DESIGN', summary: 'Premium subscription box for artisan spice brand — die-cut, foil stamp, illustrated wraparound.', tags: ['Die-Cut','Foil Stamp','Illustration'], art: 'bloom', accent: '#FF6B1A' },
    { title: 'COFFEE SLEEVE',      cat: 'PACKAGING DESIGN', summary: 'Reusable sleeve system for specialty roaster — Pantone palette, 3 roast levels, emboss.',         tags: ['Sleeve','Pantone','Emboss'],          art: 'geo', accent: '#2962FF' },
    { title: 'CAPSULE LABEL',      cat: 'PACKAGING DESIGN', summary: 'Wellness capsule label — white label to premium finish, bilingual, regulatory compliant.',         tags: ['Bilingual','Regulatory','Premium'],   art: 'circuit', accent: '#FF6B1A' },
    { title: 'GIFT BOX SYSTEM',    cat: 'PACKAGING DESIGN', summary: 'Modular gifting system for jewellery brand — 3 box sizes, ribbon, tissue, care card.',            tags: ['Modular','Jewellery','Care Card'],    art: 'neon', accent: '#2962FF' },
  ],
};

/* Fallback for categories not in the map above */
const DEFAULT_PROJECTS = (cat) => [
  { title: cat.toUpperCase() + ' PROJECT 01', cat: cat.toUpperCase(), summary: 'Concept-driven work crafted with intention — built to stand out and tell a story.', tags: ['Concept','Craft','Storytelling'], art: 'geo', accent: '#FF6B1A' },
  { title: cat.toUpperCase() + ' PROJECT 02', cat: cat.toUpperCase(), summary: 'Bold visual solutions that balance aesthetics with real-world functional clarity.',  tags: ['Visual','Functional','Bold'],      art: 'circuit', accent: '#2962FF' },
  { title: cat.toUpperCase() + ' PROJECT 03', cat: cat.toUpperCase(), summary: 'Detail-obsessed execution across every deliverable — from concept brief to export.', tags: ['Detail','Execution','Export'],     art: 'bloom', accent: '#FF6B1A' },
  { title: cat.toUpperCase() + ' PROJECT 04', cat: cat.toUpperCase(), summary: 'Strategic creativity — marrying brand purpose with high-impact visual language.',      tags: ['Strategy','Brand','Impact'],       art: 'neon', accent: '#2962FF' },
];

function getProjects(cat) {
  return PROJECTS_BY_CAT[cat] || DEFAULT_PROJECTS(cat);
}

/* ─────────────────────────────────────────────────────────
   SVG ART TILES
───────────────────────────────────────────────────────── */
function ArtTile({ type, accent }) {
  const o = accent || '#FF6B1A';
  if (type === 'geo') return (
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="tm_geo_bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1e2448"/><stop offset="100%" stopColor="#0a0d18"/>
        </radialGradient>
      </defs>
      <rect width="320" height="240" fill="url(#tm_geo_bg)"/>
      <polygon points="160,30 290,110 290,190 160,210 30,190 30,110" fill="none" stroke={o} strokeWidth="2" opacity=".6"/>
      <polygon points="160,60 250,110 250,170 160,185 70,170 70,110" fill={o} opacity=".08"/>
      <circle cx="160" cy="120" r="38" fill="none" stroke="#2962FF" strokeWidth="1.5" opacity=".5"/>
      <circle cx="160" cy="120" r="18" fill={o} opacity=".25"/>
      <line x1="30" y1="110" x2="160" y2="120" stroke={o} strokeWidth="1" opacity=".35"/>
      <line x1="290" y1="110" x2="160" y2="120" stroke="#2962FF" strokeWidth="1" opacity=".35"/>
    </svg>
  );
  if (type === 'circuit') return (
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="240" fill="#0a0d18"/>
      {[40,80,120,160,200].map((y,i) => (
        <line key={i} x1="0" y1={y} x2="320" y2={y} stroke={i%2===0 ? o : '#2962FF'} strokeWidth=".8" strokeDasharray="6 10" opacity=".25"/>
      ))}
      {[60,130,200,270].map((x,i) => (
        <line key={i} x1={x} y1="0" x2={x} y2="240" stroke={i%2===0 ? '#2962FF' : o} strokeWidth=".8" strokeDasharray="6 10" opacity=".2"/>
      ))}
      <circle cx="130" cy="80"  r="6" fill={o}      opacity=".8"/>
      <circle cx="200" cy="140" r="6" fill="#2962FF" opacity=".8"/>
      <circle cx="80"  cy="160" r="4" fill={o}      opacity=".5"/>
      <circle cx="260" cy="80"  r="4" fill="#2962FF" opacity=".5"/>
      <path d="M60 80 L130 80 L200 140 L270 140" fill="none" stroke={o} strokeWidth="1.5" opacity=".5"/>
      <rect x="130" y="90" width="70" height="40" rx="4" fill="none" stroke={o} strokeWidth="1" opacity=".3"/>
    </svg>
  );
  if (type === 'bloom') return (
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <defs>
        <radialGradient id="tm_bloom_bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1a1230"/><stop offset="100%" stopColor="#0a0d18"/>
        </radialGradient>
      </defs>
      <rect width="320" height="240" fill="url(#tm_bloom_bg)"/>
      {[0,45,90,135,180,225,270,315].map((deg,i) => {
        const r = Math.PI * deg / 180;
        return <ellipse key={i} cx={160+72*Math.cos(r)} cy={120+60*Math.sin(r)} rx="28" ry="16"
          fill={o} opacity=".12" transform={`rotate(${deg} ${160+72*Math.cos(r)} ${120+60*Math.sin(r)})`}/>;
      })}
      <circle cx="160" cy="120" r="22" fill={o} opacity=".3"/>
      <circle cx="160" cy="120" r="10" fill="#F5F0E1" opacity=".5"/>
    </svg>
  );
  if (type === 'neon') return (
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="240" fill="#08090f"/>
      <text x="30" y="90"  fontFamily="monospace" fontSize="52" fontWeight="900" fill={o} opacity=".18" letterSpacing="-2">SWK</text>
      <text x="20" y="155" fontFamily="monospace" fontSize="52" fontWeight="900" fill="#2962FF" opacity=".18" letterSpacing="-2">EYP</text>
      <rect x="24" y="96" width="210" height="14" rx="2" transform="rotate(-6 24 96)" fill={o} opacity=".6"/>
      <rect x="34" y="124" width="180" height="10" rx="2" fill="#2962FF" opacity=".35"/>
    </svg>
  );
  if (type === 'reel') return (
    <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="240" fill="#0d0e18"/>
      <rect x="0" y="0"   width="320" height="22" fill={o} opacity=".75"/>
      <rect x="0" y="218" width="320" height="22" fill={o} opacity=".75"/>
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <rect key={i} x={i*36+4} y="2" width="22" height="18" rx="2" fill="#0d0e18" opacity=".9"/>
      ))}
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <rect key={i} x={i*36+4} y="220" width="22" height="18" rx="2" fill="#0d0e18" opacity=".9"/>
      ))}
      <circle cx="160" cy="120" r="52" fill="none" stroke={o} strokeWidth="2" opacity=".4"/>
      <circle cx="160" cy="120" r="18" fill={o} opacity=".25"/>
      <polygon points="152,108 152,132 176,120" fill="#F5F0E1" opacity=".8"/>
    </svg>
  );
  return <svg viewBox="0 0 320 240" className="w-full h-full"><rect width="320" height="240" fill="#0a0d18"/></svg>;
}

/* ─────────────────────────────────────────────────────────
   VERTICAL PROGRESS RAIL
───────────────────────────────────────────────────────── */
function ProgressRail({ total, active, accent }) {
  return (
    <div className="hidden lg:flex flex-col items-center gap-1.5 select-none" aria-hidden="true">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === active ? 3 : 2,
          height: i === active ? 20 : 10,
          borderRadius: 999,
          background: i === active ? accent : 'rgba(255,255,255,.18)',
          transition: 'all .3s',
          boxShadow: i === active ? `0 0 8px ${accent}` : 'none',
        }} />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────── */
export default function ThingsMade({ onExplore }) {
  const [activeCat, setActiveCat] = useState('Logo Design');
  const [projIdx,   setProjIdx]   = useState(0);

  const projects = getProjects(activeCat);
  const total    = projects.length;
  const proj     = projects[projIdx] ?? projects[0];

  const handleCat = useCallback((cat) => {
    setActiveCat(cat);
    setProjIdx(0);
  }, []);

  const prev = () => setProjIdx(i => ((i - 1) + total) % total);
  const next = () => setProjIdx(i => (i + 1) % total);

  return (
    <section className="relative mt-10" aria-label="Things I've Made showcase">
      {/* ── Header ─────────────────────────────────── */}
      <div className="mb-6 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center gap-2 mb-3">
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF6B1A', display: 'inline-block', boxShadow: '0 0 8px rgba(255,107,26,.7)' }} />
          <span className="text-[0.68rem] font-extrabold tracking-[0.18em] uppercase" style={{ fontFamily:"'Space Grotesk',sans-serif", color: 'rgba(245,240,225,.6)' }}>
            Selected Projects
          </span>
        </div>

        {/* Title */}
        <h2 className="font-extrabold leading-tight mb-1.5"
          style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize: 'clamp(1.8rem,4.5vw,3.2rem)', letterSpacing: '-0.02em', color: '#F5F0E1' }}>
          Things I've Made
          <span style={{ color: '#FF6B1A' }}>.</span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif", color: 'rgba(245,240,225,.45)', letterSpacing: '.01em' }}>
          A little bit of everything. A lot of creativity in every project.
        </p>
      </div>

      {/* ── Category filter pills ──────────────────── */}
      <div className="mb-5">
        {/* "Pick one!" handwritten accent */}
        <div className="flex items-center gap-1.5 mb-2 justify-center select-none">
          <span style={{ fontFamily:"'Alex Brush',cursive", fontSize: '1.1rem', color: '#FF6B1A', lineHeight: 1 }}>
            Pick one!
          </span>
          <svg width="20" height="18" viewBox="0 0 20 18" fill="none" aria-hidden="true">
            <path d="M3 3 C3 3,2 9,7 12 C10 14,15 13,16 15" stroke="white" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
            <path d="M16 15 L18 11 M16 15 L12 14.5" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map(cat => {
            const on = cat === activeCat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCat(cat)}
                className="text-xs font-bold tracking-wide rounded-full cursor-pointer transition-all duration-200"
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  padding: '5px 14px',
                  background:  on ? '#FF6B1A' : 'rgba(255,255,255,.06)',
                  color:       on ? '#0E1015' : 'rgba(245,240,225,.75)',
                  border:      on ? '1.5px solid #FF8533' : '1.5px solid rgba(255,255,255,.1)',
                  boxShadow:   on ? '0 0 14px rgba(255,107,26,.4)' : 'none',
                  transform:   on ? 'scale(1.05)' : 'scale(1)',
                }}
                onMouseEnter={e => { if (!on) { e.currentTarget.style.borderColor = 'rgba(255,107,26,.55)'; e.currentTarget.style.color = '#FF8533'; }}}
                onMouseLeave={e => { if (!on) { e.currentTarget.style.borderColor = 'rgba(255,255,255,.1)'; e.currentTarget.style.color = 'rgba(245,240,225,.75)'; }}}
                aria-pressed={on}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Showcase stage ─────────────────────────── */}
      <div className="flex items-stretch gap-4">

        {/* Left progress rail */}
        <ProgressRail total={total} active={projIdx} accent={proj.accent} />

        {/* Two-col split */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* LEFT: visual preview */}
          <div
            className="rounded-[22px] overflow-hidden relative min-h-[240px] sm:min-h-[280px]"
            style={{
              background: '#0f1220',
              border: `1.5px solid ${proj.accent}44`,
              boxShadow: `0 0 40px ${proj.accent}22, 0 12px 40px rgba(0,0,0,.55)`,
              transition: 'border-color .4s, box-shadow .4s',
            }}
          >
            {/* Art */}
            <div className="absolute inset-0 transition-opacity duration-400">
              <ArtTile type={proj.art} accent={proj.accent} />
            </div>

            {/* Category chip overlay */}
            <div className="absolute top-3 left-3 z-10">
              <span
                className="text-[0.6rem] font-extrabold tracking-widest uppercase rounded-full px-3 py-1"
                style={{ background: `${proj.accent}22`, border: `1px solid ${proj.accent}66`, color: proj.accent, fontFamily:"'Space Grotesk',sans-serif" }}
              >
                {proj.cat}
              </span>
            </div>

            {/* Index overlay */}
            <div className="absolute bottom-3 right-3 z-10">
              <span className="text-[0.65rem] font-bold tabular-nums opacity-50" style={{ fontFamily:"'JetBrains Mono',monospace", color: '#F5F0E1' }}>
                {String(projIdx + 1).padStart(2,'0')} / {String(total).padStart(2,'0')}
              </span>
            </div>

            {/* Corner accent dots */}
            {[['top-2','left-2'],['top-2','right-2'],['bottom-2','left-2'],['bottom-2','right-2']].map(([v,h],i)=>(
              <div key={i} className={`absolute ${v} ${h} w-1.5 h-1.5 rounded-full opacity-50`}
                style={{ background: i%2===0 ? proj.accent : '#2962FF' }} />
            ))}
          </div>

          {/* RIGHT: info card */}
          <div
            className="rounded-[22px] flex flex-col justify-between p-5 sm:p-6"
            style={{
              background: 'rgba(14,17,27,.82)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              border: `1px solid ${proj.accent}33`,
              boxShadow: `inset 0 1px 0 rgba(255,255,255,.05), 0 12px 40px rgba(0,0,0,.5)`,
              transition: 'border-color .4s',
            }}
          >
            {/* Top: category label */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: proj.accent, boxShadow: `0 0 8px ${proj.accent}` }}
                />
                <span className="text-[0.62rem] font-extrabold tracking-widest uppercase"
                  style={{ fontFamily:"'Space Grotesk',sans-serif", color: 'rgba(245,240,225,.5)' }}>
                  {proj.cat}
                </span>
              </div>

              {/* Project title */}
              <h3
                className="font-extrabold leading-tight mb-2"
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: 'clamp(1.1rem,2.8vw,1.6rem)',
                  letterSpacing: '-0.01em',
                  color: '#F5F0E1',
                  transition: 'color .3s',
                }}
              >
                {proj.title}
              </h3>

              {/* Summary */}
              <p className="text-sm leading-relaxed mb-4"
                style={{ fontFamily:"'Space Grotesk',sans-serif", color: 'rgba(245,240,225,.6)', fontSize: '0.8rem' }}>
                {proj.summary}
              </p>

              {/* Tags */}
              <div className="mb-1">
                <p className="text-[0.62rem] font-semibold uppercase tracking-widest mb-2"
                  style={{ fontFamily:"'JetBrains Mono',monospace", color: 'rgba(245,240,225,.35)' }}>
                  Here's what went into it:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map(tag => (
                    <span key={tag}
                      className="text-[0.68rem] font-semibold rounded-full px-2.5 py-0.5"
                      style={{
                        fontFamily: "'Space Grotesk',sans-serif",
                        background: 'rgba(255,255,255,.07)',
                        border: '1px solid rgba(255,255,255,.12)',
                        color: 'rgba(245,240,225,.75)',
                      }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom: CTA + counter */}
            <div className="flex items-center justify-between gap-3 mt-4 flex-wrap">
              {/* Explore button */}
              <button
                type="button"
                onClick={() => onExplore?.(proj)}
                className="inline-flex items-center gap-2 rounded-full font-bold text-sm cursor-pointer transition-all duration-200 hover:scale-105"
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  background: '#FF6B1A',
                  color: '#0E1015',
                  padding: '8px 20px',
                  boxShadow: '0 0 18px rgba(255,107,26,.4)',
                  border: 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#FF8533'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#FF6B1A'; }}
              >
                Explore Project →
              </button>

              {/* Counter pill */}
              <div
                className="inline-flex items-center gap-0 rounded-full overflow-hidden shrink-0"
                style={{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.12)' }}
              >
                <button
                  type="button"
                  onClick={prev}
                  className="cursor-pointer transition-colors duration-150 font-bold text-sm px-3 py-1.5"
                  style={{ background: 'none', border: 'none', color: 'rgba(245,240,225,.6)', fontFamily: "'Space Grotesk',sans-serif" }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#FF6B1A'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,240,225,.6)'; }}
                  aria-label="Previous project"
                >
                  −
                </button>
                <span
                  className="text-[0.72rem] font-bold tabular-nums px-2 select-none"
                  style={{ fontFamily:"'JetBrains Mono',monospace", color: '#F5F0E1' }}
                  aria-live="polite" aria-atomic="true"
                >
                  {String(projIdx + 1).padStart(2,'0')} / {String(total).padStart(2,'0')}
                </span>
                <button
                  type="button"
                  onClick={next}
                  className="cursor-pointer transition-colors duration-150 font-bold text-sm px-3 py-1.5"
                  style={{ background: 'none', border: 'none', color: 'rgba(245,240,225,.6)', fontFamily: "'Space Grotesk',sans-serif" }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#FF6B1A'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,240,245,.6)'; }}
                  aria-label="Next project"
                >
                  +
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right progress rail */}
        <ProgressRail total={total} active={projIdx} accent={proj.accent} />

      </div>
    </section>
  );
}
