import { useState, useCallback } from 'react';
import { navigate } from '../router.js';
import CaseStudyModal from '../components/modals/CaseStudyModal.jsx';
import InquiryModal   from '../components/modals/InquiryModal.jsx';

/* ════════════════════════════════════════════════════════
   DATA — categories + projects
════════════════════════════════════════════════════════ */
const ALL_CATEGORIES = [
  'All',
  'Logo Design', 'Brand Identity', 'Business Card Design',
  'Brochures & Pamphlets', 'Catalog Design', 'Video Editing',
  '2D Animation', 'Illustration', 'Packaging Design',
  'Product Design', 'Social Media Content', 'Print Media',
];

const PROJECTS = [
  /* ── Logo Design ── */
  { id:'ld1', cat:'Logo Design', title:'Circuit Studio ID', summary:'Dark-mode icon-first identity for a Chennai dev studio — monogram, motion variant, favicon.', tags:['Monogram','Dark Mode','Motion Variant'], pal:['#FF6B1A','#2962FF','#F5F0E1','#141720'], art:'circuit', accent:'#2962FF' },
  { id:'ld2', cat:'Logo Design', title:'Spice Route Mark',  summary:'Minimal geometric wordmark built on grid principles for a Chennai-based artisan brand.',    tags:['Grid Construction','Mark System','Colour Token'], pal:['#FF6B1A','#F5E8C5','#2A1A00','#141720'], art:'geo',     accent:'#FF6B1A' },
  { id:'ld3', cat:'Logo Design', title:'Pop Bloom Identity',summary:'Hand-lettered logo with ink-stroke petals for an independent florist pop-up brand.',          tags:['Hand-Lettered','Petal Motif','Ink Stroke'], pal:['#FF6B9A','#F5F0E1','#1A0010','#141720'],  art:'bloom',    accent:'#FF6B9A' },
  { id:'ld4', cat:'Logo Design', title:'Neon Grid Logotype',summary:'High-contrast neon typographic mark for a streetwear label — custom bezier letterforms.',      tags:['Custom Type','Neon Palette','Streetwear'], pal:['#2962FF','#FF6B1A','#0A0B10','#F5F0E1'],  art:'neon',     accent:'#2962FF' },

  /* ── Brand Identity ── */
  { id:'bi1', cat:'Brand Identity', title:'Neon Market Co.',   summary:'Full Y2K-revival streetwear brand — logotype, colour palette, pattern library, social kit.',  tags:['Logo System','Color Palette','Social Kit'],          pal:['#FF1E8E','#0A0B10','#F5F0E1','#2962FF'],  art:'neon',    accent:'#FF1E8E' },
  { id:'bi2', cat:'Brand Identity', title:'SPIKEY® Studio',    summary:'Personal studio brand on orange/cobalt depth — glassmorphism system + motion guide.',         tags:['Glass System','Motion Guide','Typography'],           pal:['#FF6B1A','#2962FF','#F5F0E1','#141720'],  art:'circuit', accent:'#FF6B1A' },
  { id:'bi3', cat:'Brand Identity', title:'Drift Skate Brand', summary:'Raw concrete-and-chrome identity for a skate collective — apparel, zine, stickers.',          tags:['Zine','Apparel','Sticker Sheet'],                    pal:['#2962FF','#F5F0E1','#141720','#FF6B1A'],  art:'geo',     accent:'#2962FF' },
  { id:'bi4', cat:'Brand Identity', title:'Bloom Tea Identity',summary:'Soft-luxe tea brand with botanical illustrations, foil stamp guide, and packaging system.',    tags:['Botanical','Foil Stamp','Packaging'],                 pal:['#FF6B9A','#F5E8C5','#1A0010','#141720'],  art:'bloom',   accent:'#FF6B9A' },

  /* ── Video Editing ── */
  { id:'ve1', cat:'Video Editing', title:'SPIKEY Motion Reel', summary:'90s showreel — kinetic typography, frame cuts, custom motion graphics, original score.', tags:['Premiere Pro','After Effects','Motion Graphics'], pal:['#FF6B1A','#141720','#2962FF','#F5F0E1'], art:'reel', accent:'#FF6B1A' },
  { id:'ve2', cat:'Video Editing', title:'Brand Launch Film',  summary:'Product launch film with color-graded footage, branded lower-thirds, CTA end cards.',    tags:['Color Grade','Lower-Thirds','CTA Cards'],         pal:['#2962FF','#141720','#FF6B1A','#F5F0E1'], art:'reel', accent:'#2962FF' },
  { id:'ve3', cat:'Video Editing', title:'Social Cut Series',  summary:'Six-part vertical series for Instagram Reels — hook-first cuts, text overlays, music sync.',tags:['Reels','Hook Cuts','Music Sync'],                 pal:['#FF6B1A','#FF8533','#141720','#F5F0E1'], art:'reel', accent:'#FF8533' },
  { id:'ve4', cat:'Video Editing', title:'Event Highlight',    summary:'Single-day event into a 3-minute cinematic recap — multicam, graded, branded graphics.',   tags:['Multicam','Grading','Branded Graphics'],          pal:['#2962FF','#F5F0E1','#141720','#FF6B1A'], art:'reel', accent:'#2962FF' },

  /* ── 2D Animation ── */
  { id:'an1', cat:'2D Animation', title:'Explainer Loop',    summary:'Kinetic explainer for a fintech app — 60-second looping animation with icon transitions.',       tags:['Icon Motion','Loop','Fintech'],      pal:['#2962FF','#F5F0E1','#141720','#FF6B1A'], art:'circuit', accent:'#2962FF' },
  { id:'an2', cat:'2D Animation', title:'Character Intro',   summary:'Mascot walk-on animation for a games brand — idle loop, blink, wave, and jump cycles.',         tags:['Idle Loop','Character Rig','Cycles'], pal:['#FF6B1A','#FF8533','#F5F0E1','#141720'], art:'bloom',   accent:'#FF6B1A' },
  { id:'an3', cat:'2D Animation', title:'Logo Sting',        summary:'Three-second logo reveal — particle build, type draw, flare finish in After Effects.',           tags:['Logo Reveal','Particles','Type Draw'], pal:['#FF6B1A','#2962FF','#F5F0E1','#141720'], art:'neon',    accent:'#FF6B1A' },
  { id:'an4', cat:'2D Animation', title:'Social Motion Kit', summary:'20-asset motion kit: animated story frames, reaction stickers, looping background tiles.',       tags:['Story Frames','Stickers','Tiles'],    pal:['#2962FF','#FF6B1A','#F5F0E1','#141720'], art:'circuit', accent:'#2962FF' },

  /* ── Illustration ── */
  { id:'il1', cat:'Illustration', title:'Editorial Spread', summary:'Full-bleed editorial illustrations for a Chennai culture magazine — ink + digital hybrid.',       tags:['Editorial','Ink Hybrid','Full-Bleed'], pal:['#FF6B1A','#F5F0E1','#141720','#2962FF'], art:'bloom',   accent:'#FF6B1A' },
  { id:'il2', cat:'Illustration', title:'Character Set',    summary:"Five-character cast for a children's book — expressive line work, flat colour guide.",            tags:['Character Design','Flat Colour','Line Art'], pal:['#2962FF','#FF6B1A','#F5F0E1','#141720'], art:'geo',  accent:'#2962FF' },
  { id:'il3', cat:'Illustration', title:'Poster Series',    summary:'Acid-lime and obsidian 12-piece series for underground music collective.',                        tags:['Poster','Typography','Print'],        pal:['#FF6B1A','#0A0B10','#F5F0E1','#2962FF'], art:'neon',    accent:'#FF6B1A' },
  { id:'il4', cat:'Illustration', title:'Icon System',      summary:'48-icon set for a productivity app — dual-weight strokes, filled/outlined, dark & light.',       tags:['Icon Set','Dual Weight','App UI'],    pal:['#2962FF','#F5F0E1','#141720','#FF6B1A'], art:'circuit', accent:'#2962FF' },

  /* ── Packaging Design ── */
  { id:'pk1', cat:'Packaging Design', title:'Spice Route Box',  summary:'Premium subscription box — die-cut, foil stamp, illustrated wraparound.',                   tags:['Die-Cut','Foil Stamp','Illustration'], pal:['#FF6B1A','#F5E8C5','#2A1A00','#141720'], art:'bloom',   accent:'#FF6B1A' },
  { id:'pk2', cat:'Packaging Design', title:'Coffee Sleeve',    summary:'Reusable sleeve system for specialty roaster — Pantone palette, 3 roast levels, emboss.',    tags:['Sleeve','Pantone','Emboss'],          pal:['#2962FF','#F5F0E1','#141720','#FF6B1A'], art:'geo',     accent:'#2962FF' },
  { id:'pk3', cat:'Packaging Design', title:'Capsule Label',    summary:'Wellness capsule label — white to premium finish, bilingual, regulatory compliant.',          tags:['Bilingual','Regulatory','Premium'],   pal:['#FF6B1A','#F5F0E1','#141720','#2962FF'], art:'circuit', accent:'#FF6B1A' },
  { id:'pk4', cat:'Packaging Design', title:'Gift Box System',  summary:'Modular gifting system for jewellery brand — 3 box sizes, ribbon, tissue, care card.',       tags:['Modular','Jewellery','Care Card'],    pal:['#2962FF','#FF6B1A','#F5F0E1','#141720'], art:'neon',    accent:'#2962FF' },

  /* ── Social Media Content ── */
  { id:'sm1', cat:'Social Media Content', title:'Growth Kit 2026',   summary:'Scroll-stopping carousels, launch teasers, and cohesive grid system.',   tags:['Carousels','Launch','Grid System'], pal:['#FF8533','#FF6B1A','#141720','#F5F0E1'], art:'neon',    accent:'#FF8533' },
  { id:'sm2', cat:'Social Media Content', title:'Brand Reels Series', summary:'Six monthly brand Reels packages — motion templates, hooks, music sync.', tags:['Reels','Motion','Templates'],      pal:['#2962FF','#FF6B1A','#F5F0E1','#141720'], art:'circuit', accent:'#2962FF' },

  /* ── Print Media ── */
  { id:'pm1', cat:'Print Media', title:'Annual Report 2026',  summary:'72-page branded report — infographics, charts, typographic layout, print-ready.', tags:['Layout','Infographics','Print-Ready'], pal:['#2962FF','#F5F0E1','#141720','#FF6B1A'], art:'circuit', accent:'#2962FF' },
  { id:'pm2', cat:'Print Media', title:'Conference Identity', summary:'Full event identity — programme booklet, name badge system, wayfinding.',          tags:['Event','Wayfinding','Booklet'],       pal:['#FF6B1A','#2962FF','#F5F0E1','#141720'], art:'geo',     accent:'#FF6B1A' },
];

/* ════════════════════════════════════════════════════════
   SVG ART TILES (mini, blueprint style)
════════════════════════════════════════════════════════ */
function ArtTile({ type, accent }) {
  const o = accent || '#FF6B1A';
  if (type === 'circuit') return (
    <svg viewBox="0 0 160 120" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <rect width="160" height="120" fill="#0a0d18"/>
      {[20,40,60,80,100].map((y,i) => <line key={i} x1="0" y1={y} x2="160" y2={y} stroke={i%2===0?o:'#2962FF'} strokeWidth=".7" strokeDasharray="5 8" opacity=".2"/>)}
      {[30,65,100,135].map((x,i) => <line key={i} x1={x} y1="0" x2={x} y2="120" stroke={i%2===0?'#2962FF':o} strokeWidth=".7" strokeDasharray="5 8" opacity=".18"/>)}
      <circle cx="65"  cy="40"  r="5" fill={o}      opacity=".8"/>
      <circle cx="100" cy="70"  r="5" fill="#2962FF" opacity=".8"/>
      <path d="M30 40 L65 40 L100 70 L135 70" fill="none" stroke={o} strokeWidth="1.5" opacity=".6"/>
    </svg>
  );
  if (type === 'geo') return (
    <svg viewBox="0 0 160 120" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <defs><radialGradient id={`gb${accent}`} cx="50%" cy="50%" r="70%"><stop offset="0%" stopColor="#1e2448"/><stop offset="100%" stopColor="#0a0d18"/></radialGradient></defs>
      <rect width="160" height="120" fill={`url(#gb${accent})`}/>
      <polygon points="80,15 145,55 145,95 80,105 15,95 15,55" fill="none" stroke={o} strokeWidth="1.5" opacity=".55"/>
      <circle cx="80" cy="60" r="22" fill="none" stroke="#2962FF" strokeWidth="1" opacity=".45"/>
      <circle cx="80" cy="60" r="8" fill={o} opacity=".3"/>
    </svg>
  );
  if (type === 'bloom') return (
    <svg viewBox="0 0 160 120" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <defs><radialGradient id={`bb${accent}`} cx="50%" cy="50%" r="70%"><stop offset="0%" stopColor="#1a1230"/><stop offset="100%" stopColor="#0a0d18"/></radialGradient></defs>
      <rect width="160" height="120" fill={`url(#bb${accent})`}/>
      {[0,45,90,135,180,225,270,315].map((deg,i)=>{ const r=Math.PI*deg/180; return <ellipse key={i} cx={80+36*Math.cos(r)} cy={60+28*Math.sin(r)} rx="14" ry="8" fill={o} opacity=".1" transform={`rotate(${deg} ${80+36*Math.cos(r)} ${60+28*Math.sin(r)})`}/>; })}
      <circle cx="80" cy="60" r="12" fill={o} opacity=".25"/>
    </svg>
  );
  if (type === 'neon') return (
    <svg viewBox="0 0 160 120" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <rect width="160" height="120" fill="#08090f"/>
      <text x="10" y="52" fontFamily="monospace" fontSize="32" fontWeight="900" fill={o} opacity=".15" letterSpacing="-1">SPK</text>
      <rect x="10" y="58" width="110" height="8" rx="2" transform="rotate(-5 10 58)" fill={o} opacity=".6"/>
      <rect x="14" y="78" width="90"  height="6" rx="2" fill="#2962FF" opacity=".35"/>
    </svg>
  );
  /* reel */
  return (
    <svg viewBox="0 0 160 120" style={{ width:'100%', height:'100%' }} aria-hidden="true">
      <rect width="160" height="120" fill="#0d0e18"/>
      <rect x="0" y="0"   width="160" height="12" fill={o} opacity=".7"/>
      <rect x="0" y="108" width="160" height="12" fill={o} opacity=".7"/>
      <circle cx="80" cy="60" r="30" fill="none" stroke={o} strokeWidth="1.5" opacity=".35"/>
      <polygon points="72,50 72,70 94,60" fill="#F5F0E1" opacity=".8"/>
    </svg>
  );
}

/* ════════════════════════════════════════════════════════
   PROJECT CARD
════════════════════════════════════════════════════════ */
function ProjectCard({ project, onClick }) {
  const { title, cat, summary, tags, pal, art, accent } = project;
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display:'flex', flexDirection:'column',
        background:'rgba(14,16,24,.85)',
        border:`1.5px solid ${accent}33`,
        borderRadius:18, overflow:'hidden', cursor:'pointer',
        transition:'border-color .2s, transform .2s',
        textAlign:'left',
      }}
      onMouseEnter={e=>{ e.currentTarget.style.borderColor=accent+'88'; e.currentTarget.style.transform='translateY(-3px)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.borderColor=accent+'33'; e.currentTarget.style.transform='none'; }}
    >
      {/* Art */}
      <div style={{ height:130, overflow:'hidden', flexShrink:0 }}>
        <ArtTile type={art} accent={accent}/>
      </div>

      {/* Body */}
      <div style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:8, flex:1 }}>
        {/* Cat chip */}
        <span style={{
          display:'inline-block', alignSelf:'flex-start',
          fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.6rem', letterSpacing:'.12em', textTransform:'uppercase',
          background:`${accent}18`, border:`1px solid ${accent}55`, borderRadius:999,
          padding:'3px 10px', color: accent,
        }}>{cat}</span>

        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.95rem', color:'#F5F0E1', lineHeight:1.25 }}>{title}</div>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:400, fontSize:'.78rem', lineHeight:1.55, color:'rgba(245,240,225,.55)', flex:1 }}>{summary}</div>

        {/* Palette swatches */}
        <div style={{ display:'flex', gap:5, alignItems:'center' }}>
          {pal.map((c,i) => (
            <div
              key={i}
              title={c}
              style={{ width:16, height:16, borderRadius:4, background:c, border:'1px solid rgba(255,255,255,.12)', cursor:'pointer', flexShrink:0 }}
              onClick={ev => { ev.stopPropagation(); navigator.clipboard?.writeText(c).catch(()=>{}); }}
            />
          ))}
        </div>

        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
          {tags.map(t => (
            <span key={t} style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'.65rem', background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', borderRadius:999, padding:'2px 8px', color:'rgba(245,240,225,.65)' }}>{t}</span>
          ))}
        </div>
      </div>
    </button>
  );
}

/* ════════════════════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════════════════════ */
export default function ProjectsPage() {
  const [activeCat,  setActiveCat]  = useState('All');
  const [caseStudy,  setCaseStudy]  = useState(null);
  const [inquiry,    setInquiry]    = useState(false);

  const filtered = activeCat === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.cat === activeCat);

  const handleCat = useCallback((cat) => setActiveCat(cat), []);

  /* Map project card to a CaseStudyModal-compatible object */
  const openProject = useCallback((p) => {
    setCaseStudy({
      id: p.id, title: p.title,
      subtitle: p.cat,
      category: p.cat,
      description: p.summary,
      tags: p.tags,
      accent: p.accent,
      bg: `radial-gradient(circle at 50% 35%, ${p.accent}22 0%, #0a0d18 100%)`,
      border: p.accent,
      glyph: '◈',
      type: p.cat, year: '2026',
    });
  }, []);

  return (
    <div style={{ overflowX:'clip' }}>
      <div
        className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10"
        style={{ paddingTop:'clamp(2rem,5vw,4rem)', paddingBottom:64 }}
      >

        {/* ── Header ── */}
        <div style={{ marginBottom:40 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:12 }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF6B1A', display:'inline-block', boxShadow:'0 0 8px rgba(255,107,26,.7)' }}/>
            <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.72rem', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(245,240,225,.55)' }}>Selected Projects</span>
          </div>
          <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(2rem,5.5vw,3.6rem)', letterSpacing:'-.03em', color:'#F5F0E1', lineHeight:1.05 }}>
            Things I've Made<span style={{ color:'#FF6B1A' }}>.</span>
          </h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:400, fontSize:'clamp(.85rem,1.5vw,1rem)', color:'rgba(245,240,225,.5)', marginTop:10, maxWidth:'56ch' }}>
            A curated selection of branding, motion, and design work — click any project to explore.
          </p>
        </div>

        {/* ── Category filters ── */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:36 }}>
          {ALL_CATEGORIES.map(cat => {
            const on = cat === activeCat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCat(cat)}
                style={{
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.78rem', letterSpacing:'.03em',
                  padding:'6px 16px', borderRadius:999, cursor:'pointer',
                  background: on ? '#FF6B1A' : 'rgba(255,255,255,.06)',
                  color:       on ? '#080A12' : 'rgba(245,240,225,.75)',
                  border:      on ? '1.5px solid #FF8533' : '1.5px solid rgba(255,255,255,.1)',
                  boxShadow:   on ? '0 0 14px rgba(255,107,26,.4)' : 'none',
                  transition:'all .18s',
                }}
                onMouseEnter={e=>{ if(!on){ e.currentTarget.style.borderColor='rgba(255,107,26,.55)'; e.currentTarget.style.color='#FF8533'; }}}
                onMouseLeave={e=>{ if(!on){ e.currentTarget.style.borderColor='rgba(255,255,255,.1)'; e.currentTarget.style.color='rgba(245,240,225,.75)'; }}}
                aria-pressed={on}
              >{cat}{cat==='All' ? ` (${PROJECTS.length})` : ''}</button>
            );
          })}
        </div>

        {/* ── Project count ── */}
        <div style={{ fontFamily:'monospace', fontSize:'.65rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.3)', marginBottom:20 }}>
          Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
          {activeCat !== 'All' ? ` in "${activeCat}"` : ''}
        </div>

        {/* ── Grid ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          style={{ gap:20 }}
        >
          {filtered.map(p => (
            <ProjectCard key={p.id} project={p} onClick={() => openProject(p)} />
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div style={{ textAlign:'center', padding:'80px 0', color:'rgba(245,240,225,.3)', fontFamily:"'Space Grotesk',sans-serif" }}>
            <div style={{ fontSize:'2rem', marginBottom:12 }}>◈</div>
            <div style={{ fontWeight:700, fontSize:'.9rem' }}>No projects in this category yet</div>
          </div>
        )}

      </div>

      {/* ── Modals ── */}
      <CaseStudyModal
        open={!!caseStudy}
        onClose={() => setCaseStudy(null)}
        project={caseStudy}
        onInquiry={() => { setCaseStudy(null); setInquiry(true); }}
      />
      <InquiryModal open={inquiry} onClose={() => setInquiry(false)} />
    </div>
  );
}
