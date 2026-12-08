import React, { useState, useEffect, useMemo, useRef } from 'react';

/* ─────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────── */
const STORAGE_KEY = 'spikey_portfolio_projects_v1';

const ORBIT_LOGOS = [
  { id:'pr',        name:'Premiere Pro',    src:'/logos/premiere-pro.svg',    glow:'rgba(41,98,255,0.45)' },
  { id:'ae',        name:'After Effects',   src:'/logos/after-effects.svg',   glow:'rgba(41,98,255,0.45)' },
  { id:'ai',        name:'Illustrator',     src:'/logos/illustrator.svg',     glow:'rgba(255,107,26,0.45)' },
  { id:'ps',        name:'Photoshop',       src:'/logos/photoshop.svg',       glow:'rgba(41,98,255,0.45)' },
  { id:'lr',        name:'Lightroom',       src:'/logos/lightroom.svg',       glow:'rgba(41,98,255,0.45)' },
  { id:'davinci',   name:'DaVinci Resolve', src:'/logos/davinci-resolve.svg', glow:'rgba(255,107,26,0.4)'  },
  { id:'coreldraw', name:'CorelDRAW',       src:'/logos/coreldraw.svg',       glow:'rgba(74,222,128,0.35)' },
];

const INITIAL_PROJECTS = [
  {
    id:'proj-1', code:'01 / Case Study',
    title:'Samay — Doctor Booking App',
    category:'Design',
    meta:'UX/UI Design · Figma · Mobile · 38 Screens',
    summary:'Voice-first appointment matching and live clinic arrival timing.',
    ctaLabel:'View Project ↗',
  },
  {
    id:'proj-2', code:'02 / Video Production',
    title:'Motion Reel 2026 — Brand Campaign',
    category:'Edit',
    meta:'Editing · After Effects · Premiere Pro',
    summary:'High-tempo launch film with kinetic typography and sound design.',
    ctaLabel:'Watch Reel ↗',
  },
  {
    id:'proj-3', code:'03 / Creative Studio',
    title:'Visual Identity & 3D Asset Pack',
    category:'Create',
    meta:'Art Direction · Typography · Visual System',
    summary:'Cohesive visual assets, badges, and launch graphics for digital creators.',
    ctaLabel:'Explore ↗',
  },
];

const CAPABILITIES = [
  { num:'01', title:'Web & UI/UX',       desc:'Blank-page structures designed for clarity, impact, and conversion.' },
  { num:'02', title:'Video & Motion',    desc:'High-impact edits, custom motion graphics, sound design, and reels.' },
  { num:'03', title:'Creative & Brand',  desc:'Product visual assets, custom typography, identity, and branding.' },
];

const PROCESS_STEPS = ['01 Discover','02 Creative Concept','03 Build & Edit','04 Launch & Deliver'];
const SKILLS = ['UI Design','Video Editing','Motion Graphics','3D Art','Branding'];
const CATEGORIES = ['All','Design','Edit','Create'];

/* ─────────────────────────────────────────────────────
   ORBIT SECTION  (pure CSS animation, no framer-motion)
───────────────────────────────────────────────────── */
function HeroOrbitCard({ portraitSrc = '/images/spikey-portrait.png' }) {
  const [isFlipped,   setIsFlipped]   = useState(false);
  const [hoveredLogo, setHoveredLogo] = useState(null);

  const toggle    = () => setIsFlipped(f => !f);
  const onKeyDown = (e) => { if (e.key==='Enter'||e.key===' '){ e.preventDefault(); toggle(); } };

  /* Orbit uses CSS animation so no dep needed */
  const R = 165; /* translate radius in px */

  return (
    <div style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'center',
                  width:'clamp(340px,45vw,480px)', aspectRatio:'1/1', userSelect:'none', flexShrink:0 }}>
      <style>{`
        @keyframes orbit-cw  { to { transform: rotate(360deg);  } }
        @keyframes orbit-ccw { to { transform: rotate(-360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .orb-track, .orb-unspin { animation: none !important; }
        }
      `}</style>

      {/* Ambient glows */}
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', top:'-24px', left:'-24px',
        width:220, height:220, borderRadius:'50%', background:'rgba(255,107,26,.18)', filter:'blur(60px)' }}/>
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', bottom:'-24px', right:'-16px',
        width:220, height:220, borderRadius:'50%', background:'rgba(41,98,255,.18)', filter:'blur(60px)' }}/>

      {/* ── LAYER 1: orbit ring + logos ── */}
      <div style={{ position:'absolute', inset:0, zIndex:10,
                    display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
        <svg viewBox="0 0 420 420" aria-hidden="true"
          style={{ position:'absolute', width:'96%', height:'96%', overflow:'visible' }}>
          <circle cx="210" cy="210" r="190"
            fill="none" stroke="rgba(245,240,225,0.16)" strokeWidth="1.25" strokeDasharray="4 6"/>
        </svg>

        {/* Spinning ring container */}
        <div className="orb-track" style={{
          position:'absolute', width:420, height:420, borderRadius:'50%',
          animation:'orbit-cw 34s linear infinite',
          animationPlayState: hoveredLogo ? 'paused' : 'running',
        }}>
          {ORBIT_LOGOS.map((logo, i) => {
            const angleDeg = (360 / ORBIT_LOGOS.length) * i;
            const isHov = hoveredLogo === logo.id;
            return (
              <div key={logo.id} style={{
                position:'absolute', top:'50%', left:'50%',
                marginLeft:-20, marginTop:-20,
                transform:`rotate(${angleDeg}deg) translate(${R}px) rotate(-${angleDeg}deg)`,
              }}>
                <div className="orb-unspin" style={{
                  animation:'orbit-ccw 34s linear infinite',
                  animationPlayState: hoveredLogo ? 'paused' : 'running',
                  display:'flex', flexDirection:'column', alignItems:'center',
                  gap:4, cursor:'pointer', pointerEvents:'auto',
                }}
                  onMouseEnter={() => setHoveredLogo(logo.id)}
                  onMouseLeave={() => setHoveredLogo(null)}
                >
                  {/* Dark rounded-square badge chip */}
                  <div style={{
                    width:40, height:40, borderRadius:10,
                    background: isHov ? 'rgba(16,20,34,0.98)' : 'rgba(16,20,34,0.82)',
                    border: isHov ? `1.5px solid ${logo.glow.replace(/[\d.]+\)$/,'0.9)')}` : '1px solid rgba(255,255,255,0.08)',
                    boxShadow: isHov ? `0 0 0 2px ${logo.glow},0 0 18px ${logo.glow},0 0 36px ${logo.glow}` : '0 4px 14px rgba(0,0,0,.55)',
                    display:'flex', alignItems:'center', justifyContent:'center',
                    backdropFilter:'blur(8px)',
                    transition:'border-color .22s,box-shadow .22s',
                  }}>
                    <img src={logo.src} alt={logo.name} draggable={false}
                      width={26} height={26}
                      style={{ display:'block', objectFit:'contain', pointerEvents:'none',
                               transform: isHov ? 'scale(1.15)' : 'scale(1)',
                               transition:'transform .2s',
                               filter: isHov ? `drop-shadow(0 0 8px ${logo.glow})` : 'none' }}
                      onError={e=>{ if(!e.currentTarget.src.endsWith('.png')) e.currentTarget.src=logo.src.replace('.svg','.png'); else e.currentTarget.style.display='none'; }}
                    />
                  </div>
                  {/* Hover label */}
                  {isHov && (
                    <span style={{ padding:'2px 10px', borderRadius:999, fontSize:'10px', fontWeight:600,
                                   letterSpacing:'.04em', whiteSpace:'nowrap', background:'rgba(20,23,32,.96)',
                                   color:'#F5F0E1', border:`1px solid ${logo.glow.replace(/[\d.]+\)$/,'0.5)')}`,
                                   fontFamily:"'Space Grotesk',sans-serif" }}>{logo.name}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── LAYER 2: tilted frosted-glass flip card ── */}
      <div
        role="button" tabIndex={0}
        aria-label={isFlipped ? 'Flip back to portrait' : 'Flip for About Me'}
        onClick={toggle} onKeyDown={onKeyDown}
        style={{ position:'relative', zIndex:20,
                 width:'clamp(250px,28vw,285px)', height:'clamp(345px,38vw,385px)',
                 transform:'rotate(-3deg)', cursor:'pointer',
                 perspective:'1200px', outline:'none', flexShrink:0 }}
      >
        {/* Orange → cobalt rim glow */}
        <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute',
          inset:'-1.5px', borderRadius:26,
          background:'linear-gradient(135deg,rgba(255,107,26,.85) 0%,rgba(245,240,225,.15) 50%,rgba(41,98,255,.85) 100%)',
          filter:'blur(1px)', opacity:.92 }}/>
        <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute',
          inset:'-8px', borderRadius:30,
          background:'linear-gradient(135deg,rgba(255,107,26,.22) 0%,transparent 50%,rgba(41,98,255,.22) 100%)',
          filter:'blur(16px)' }}/>

        {/* preserve-3d inner */}
        <div style={{ position:'relative', width:'100%', height:'100%',
                      transformStyle:'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      transition:'transform .65s cubic-bezier(.25,.46,.45,.94)' }}>

          {/* Front face */}
          <div style={{ position:'absolute', inset:0,
                        backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                        borderRadius:25, overflow:'visible',
                        background:'rgba(20,23,32,.65)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
                        border:'1px solid rgba(245,240,225,.15)',
                        boxShadow:'0 24px 60px rgba(0,0,0,.65), inset 0 1px 1px rgba(245,240,225,.18)',
                        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-end' }}>
            <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:0, borderRadius:25,
              background:'linear-gradient(135deg,rgba(41,98,255,.08) 0%,transparent 50%,rgba(255,107,26,.12) 100%)' }}/>
            <img src={portraitSrc} alt="Siva Nthan monochrome portrait" draggable={false}
              style={{ position:'relative', zIndex:10, width:'96%', height:'auto', maxWidth:'none',
                       objectFit:'contain', objectPosition:'bottom',
                       filter:'drop-shadow(0 14px 24px rgba(0,0,0,.65))', pointerEvents:'none' }}
              onError={e=>{ e.currentTarget.src='/assets/spikey-color-portrait.png'; }}
            />
            <div style={{ position:'absolute', bottom:14, zIndex:20,
                          display:'inline-flex', alignItems:'center', gap:6,
                          padding:'4px 14px', borderRadius:999,
                          background:'rgba(20,23,32,.85)', backdropFilter:'blur(8px)',
                          border:'1px solid rgba(245,240,225,.2)',
                          color:'#F5F0E1', fontSize:'11px', fontWeight:500, letterSpacing:'.06em',
                          whiteSpace:'nowrap', fontFamily:"'Space Grotesk',sans-serif",
                          boxShadow:'0 4px 14px rgba(0,0,0,.45)' }}>
              <span style={{ color:'#FF6B1A' }}>↻</span>
              Flip for About Me
            </div>
          </div>

          {/* Back face — About Me */}
          <div style={{ position:'absolute', inset:0,
                        backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                        transform:'rotateY(180deg)', borderRadius:25,
                        background:'rgba(20,23,32,.90)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
                        border:'1px solid rgba(245,240,225,.2)',
                        boxShadow:'0 24px 60px rgba(0,0,0,.70), inset 0 1px 1px rgba(245,240,225,.18)',
                        padding:'clamp(18px,3vw,24px)',
                        display:'flex', flexDirection:'column', justifyContent:'space-between',
                        textAlign:'center', overflow:'hidden' }}>
            <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:0, borderRadius:25,
              background:'linear-gradient(135deg,rgba(255,107,26,.10) 0%,transparent 50%,rgba(41,98,255,.12) 100%)' }}/>
            <div style={{ position:'relative', zIndex:1 }}>
              <span style={{ display:'inline-flex', alignItems:'center', gap:4,
                             padding:'4px 12px', borderRadius:999,
                             background:'#FF6B1A', color:'#141720',
                             fontSize:'11px', fontWeight:800, letterSpacing:'.1em', textTransform:'uppercase' }}>
                ✦ About Me
              </span>
              <div style={{ marginTop:12, fontFamily:"'Space Grotesk',sans-serif", fontWeight:800,
                            fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:'#F5F0E1',
                            letterSpacing:'-.02em', lineHeight:1.1 }}>Siva Nthan</div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'11px',
                            color:'rgba(245,240,225,.7)', marginTop:3 }}>
                Designer · Video Editor · Creator
              </div>
            </div>
            <p style={{ position:'relative', zIndex:1,
                        fontFamily:"'Space Grotesk',sans-serif", fontSize:'11px',
                        lineHeight:1.65, color:'rgba(245,240,225,.85)', margin:0 }}>
              Building bold digital interfaces, clean motion edits, and visual systems from Chennai with a focus on speed and craft.
            </p>
            <div style={{ position:'relative', zIndex:1, display:'flex', flexWrap:'wrap', justifyContent:'center', gap:5 }}>
              {SKILLS.map(s => (
                <span key={s} style={{ padding:'3px 9px', borderRadius:999,
                                       fontSize:'11px', background:'rgba(28,33,48,.8)',
                                       color:'rgba(245,240,225,.9)',
                                       border:'1px solid rgba(245,240,225,.15)',
                                       fontFamily:"'Space Grotesk',sans-serif" }}>{s}</span>
              ))}
            </div>
            <div style={{ position:'relative', zIndex:1, fontSize:'11px', color:'rgba(245,240,225,.6)' }}>
              <span style={{ color:'#2962FF' }}>↺</span> Click to flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   UPLOAD MODAL
───────────────────────────────────────────────────── */
function UploadModal({ onClose, onAdd }) {
  const [title,          setTitle]          = useState('');
  const [category,       setCategory]       = useState('Design');
  const [meta,           setMeta]           = useState('');
  const [summary,        setSummary]        = useState('');
  const [previewDataUrl, setPreviewDataUrl] = useState(undefined);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || file.name.toLowerCase().endsWith('.eps')) return;
    const reader = new FileReader();
    reader.onload = () => { if (typeof reader.result === 'string') setPreviewDataUrl(reader.result); };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), category, meta: meta.trim(), summary: summary.trim(), previewDataUrl });
  };

  /* ESC to close */
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const inp = {
    width:'100%', padding:'8px 12px', borderRadius:12,
    background:'#1C2130', border:'1px solid rgba(245,240,225,.15)',
    color:'#F5F0E1', fontSize:'12px', outline:'none',
    fontFamily:"'Space Grotesk',sans-serif",
  };

  return (
    <div style={{ position:'fixed', inset:0, zIndex:9000,
                  background:'rgba(0,0,0,.70)', backdropFilter:'blur(6px)',
                  display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}
      onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div style={{ width:'100%', maxWidth:420, borderRadius:20,
                    background:'#141720', border:'1px solid rgba(245,240,225,.15)',
                    padding:24, boxShadow:'0 32px 80px rgba(0,0,0,.8)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
          <div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'1rem', color:'#F5F0E1' }}>Upload Project</div>
            <div style={{ fontSize:'11px', color:'rgba(245,240,225,.6)', marginTop:2 }}>Saved locally in browser storage (no backend needed)</div>
          </div>
          <button type="button" onClick={onClose} style={{ background:'none', border:'none', color:'rgba(245,240,225,.6)', fontSize:'1rem', cursor:'pointer' }}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div>
            <label style={{ display:'block', fontSize:'12px', color:'rgba(245,240,225,.8)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Project Title *</label>
            <input type="text" required placeholder="e.g. Neon Launch Film" value={title} onChange={e=>setTitle(e.target.value)} style={inp}/>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div>
              <label style={{ display:'block', fontSize:'12px', color:'rgba(245,240,225,.8)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Category</label>
              <select value={category} onChange={e=>setCategory(e.target.value)} style={inp}>
                <option value="Design">Design</option>
                <option value="Edit">Edit</option>
                <option value="Create">Create</option>
              </select>
            </div>
            <div>
              <label style={{ display:'block', fontSize:'12px', color:'rgba(245,240,225,.8)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Tools / Role</label>
              <input type="text" placeholder="After Effects · Figma" value={meta} onChange={e=>setMeta(e.target.value)} style={inp}/>
            </div>
          </div>
          <div>
            <label style={{ display:'block', fontSize:'12px', color:'rgba(245,240,225,.8)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Short Summary</label>
            <textarea rows={2} placeholder="Brief description..." value={summary} onChange={e=>setSummary(e.target.value)} style={{ ...inp, resize:'vertical' }}/>
          </div>
          <div>
            <label style={{ display:'block', fontSize:'12px', color:'rgba(245,240,225,.8)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Project File (.png, .jpg, .webp, .svg)</label>
            <input type="file" accept=".png,.jpg,.jpeg,.webp,.svg" onChange={handleFile}
              style={{ fontSize:'12px', color:'rgba(245,240,225,.7)', cursor:'pointer', width:'100%' }}/>
          </div>
          <div style={{ display:'flex', justifyContent:'flex-end', gap:8, paddingTop:4 }}>
            <button type="button" onClick={onClose}
              style={{ padding:'8px 16px', borderRadius:12, background:'#1C2130', color:'rgba(245,240,225,.8)', fontSize:'12px', border:'none', cursor:'pointer' }}>Cancel</button>
            <button type="submit"
              style={{ padding:'8px 16px', borderRadius:12, background:'#FF6B1A', color:'#141720', fontSize:'12px', fontWeight:700, border:'none', cursor:'pointer' }}>Save Project</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   CONTACT MODAL (simple, matches existing pattern)
───────────────────────────────────────────────────── */
function ContactModal({ onClose }) {
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  return (
    <div style={{ position:'fixed', inset:0, zIndex:9000,
                  background:'rgba(0,0,0,.70)', backdropFilter:'blur(6px)',
                  display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}
      onClick={e => { if(e.target===e.currentTarget) onClose(); }}>
      <div style={{ width:'100%', maxWidth:360, borderRadius:20,
                    background:'#141720', border:'1px solid rgba(245,240,225,.15)',
                    padding:24, textAlign:'center', boxShadow:'0 32px 80px rgba(0,0,0,.8)' }}>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'1.2rem', color:'#F5F0E1', marginBottom:6 }}>Let's Work Together</div>
        <div style={{ fontSize:'12px', color:'rgba(245,240,225,.7)', marginBottom:16 }}>Available for design, editing, and creative builds.</div>
        <div style={{ padding:'10px 14px', borderRadius:12, background:'#1C2130', fontSize:'13px', color:'#F5F0E1', marginBottom:16, fontFamily:'monospace' }}>hello@spikey.design</div>
        <button type="button" onClick={onClose}
          style={{ width:'100%', padding:'10px', borderRadius:12, background:'#FF6B1A', color:'#141720', fontSize:'12px', fontWeight:700, border:'none', cursor:'pointer' }}>Close</button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   HOME PAGE — main export
───────────────────────────────────────────────────── */
export default function HomePage({ portraitSrc = '/images/spikey-portrait.png' }) {
  const [isUploadOpen,    setIsUploadOpen]    = useState(false);
  const [isContactOpen,   setIsContactOpen]   = useState(false);
  const [activeCategory,  setActiveCategory]  = useState('All');
  const [projects,        setProjects]        = useState(INITIAL_PROJECTS);

  /* Persist to localStorage */
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setProjects(parsed);
      }
    } catch {}
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); } catch {}
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(p => p.category === activeCategory);
  }, [projects, activeCategory]);

  const handleAddProject = ({ title, category, meta, summary, previewDataUrl }) => {
    const idx = String(projects.length + 1).padStart(2,'0');
    setProjects(prev => [{
      id: `${Date.now()}`,
      code: `${idx} / ${category}`,
      title, category,
      meta: meta || `${category} · Local Upload`,
      summary: summary || 'Added via browser control panel.',
      ctaLabel: 'View Project ↗',
      previewDataUrl,
    }, ...prev]);
    setIsUploadOpen(false);
  };

  const handleDelete = (id) => setProjects(prev => prev.filter(p => p.id !== id));

  return (
    <div style={{ minHeight:'100vh', width:'100%', overflowX:'clip',
                  background:'#141720', color:'#F5F0E1',
                  fontFamily:"'Space Grotesk',sans-serif", position:'relative' }}>

      {/* Fixed ambient glows */}
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'fixed', top:'-96px', left:'-96px',
        width:384, height:384, borderRadius:'50%', background:'rgba(255,107,26,.12)', filter:'blur(80px)', zIndex:0 }}/>
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'fixed', bottom:0, right:0,
        width:448, height:448, borderRadius:'50%', background:'rgba(41,98,255,.12)', filter:'blur(80px)', zIndex:0 }}/>

      {/* ── Sticky pill nav ── */}
      <header style={{ position:'sticky', top:20, zIndex:40, display:'flex', justifyContent:'center', padding:'0 16px' }}>
        <nav aria-label="Primary navigation" style={{
          display:'inline-flex', alignItems:'center', gap:24,
          padding:'10px 24px', borderRadius:999,
          background:'rgba(28,33,48,.82)', backdropFilter:'blur(14px)',
          border:'1px solid rgba(245,240,225,.1)',
          boxShadow:'0 8px 32px rgba(0,0,0,.5)',
        }}>
          <a href="#hero" style={{ padding:'4px 14px', borderRadius:999,
            background:'#FF6B1A', color:'#141720', fontSize:'12px', fontWeight:700,
            textDecoration:'none', cursor:'pointer' }}>Home</a>
          <a href="#capabilities" style={{ fontSize:'12px', fontWeight:500, color:'rgba(245,240,225,.8)',
            textDecoration:'none', cursor:'pointer' }}
            onMouseEnter={e=>{e.currentTarget.style.color='#F5F0E1';}}
            onMouseLeave={e=>{e.currentTarget.style.color='rgba(245,240,225,.8)';}}>About</a>
          <a href="#work" style={{ fontSize:'12px', fontWeight:500, color:'rgba(245,240,225,.8)',
            textDecoration:'none', cursor:'pointer' }}
            onMouseEnter={e=>{e.currentTarget.style.color='#F5F0E1';}}
            onMouseLeave={e=>{e.currentTarget.style.color='rgba(245,240,225,.8)';}}>Projects</a>
          <button type="button" onClick={() => setIsUploadOpen(true)}
            aria-label="Open upload panel"
            style={{ background:'none', border:'none', fontSize:'14px',
                     color:'rgba(245,240,225,.8)', cursor:'pointer' }}
            onMouseEnter={e=>{e.currentTarget.style.color='#FF6B1A';}}
            onMouseLeave={e=>{e.currentTarget.style.color='rgba(245,240,225,.8)';}}>☰</button>
        </nav>
      </header>

      {/* ── Main content ── */}
      <main style={{ maxWidth:1152, margin:'0 auto', padding:'24px 16px 64px', position:'relative', zIndex:1 }}>

        {/* ════ HERO ════ */}
        <section id="hero" style={{ display:'grid', gridTemplateColumns:'1fr',
          gap:40, alignItems:'center', padding:'24px 0 40px' }}
          className="lg:grid-cols-[1fr_1fr]">

          {/* Left — orbit + flip card */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center',
                        minHeight:420, position:'relative' }}>
            <HeroOrbitCard portraitSrc={portraitSrc} />
          </div>

          {/* Right — SPIKEY, loading bar, capabilities */}
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', gap:0 }}>
            {/* Let's Talk button */}
            <div style={{ width:'100%', display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
              <button type="button" onClick={() => setIsContactOpen(true)}
                style={{ padding:'8px 20px', borderRadius:999,
                         background:'#FF6B1A', color:'#141720',
                         fontSize:'12px', fontWeight:700, letterSpacing:'.03em',
                         border:'none', cursor:'pointer',
                         boxShadow:'0 0 24px rgba(255,107,26,.45)' }}
                onMouseEnter={e=>{e.currentTarget.style.filter='brightness(1.1)';}}
                onMouseLeave={e=>{e.currentTarget.style.filter='none';}}>
                Let's Talk ↗
              </button>
            </div>

            {/* SPIKEY heading */}
            <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800,
                         fontSize:'clamp(3.2rem,8vw,5.5rem)', letterSpacing:'-.03em',
                         color:'#F5F0E1', lineHeight:1, margin:0 }}>SPIKEY</h1>

            {/* Segmented loading bar */}
            <div style={{ marginTop:16 }}>
              <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                {Array.from({ length:11 }).map((_,i) => (
                  <span key={i} style={{
                    width:10, height:10, borderRadius:2,
                    background: i < 7 ? '#FF6B1A' : 'rgba(245,240,225,.15)',
                  }}/>
                ))}
              </div>
              <p style={{ marginTop:6, fontSize:'10px', letterSpacing:'.22em',
                          color:'rgba(245,240,225,.5)', textTransform:'uppercase',
                          fontFamily:"'Space Grotesk',sans-serif" }}>LOADING...</p>
            </div>

            {/* Availability strip */}
            <div style={{ marginTop:24, width:'100%', display:'flex', flexWrap:'wrap',
                          alignItems:'center', justifyContent:'space-between', gap:12,
                          padding:'12px 16px', borderRadius:14,
                          background:'rgba(28,33,48,.60)', border:'1px solid rgba(245,240,225,.1)',
                          fontSize:'12px', color:'rgba(245,240,225,.8)' }}>
              <span style={{ display:'flex', alignItems:'center', gap:8, fontWeight:500, color:'#F5F0E1' }}>
                <span style={{ width:8, height:8, borderRadius:'50%', background:'#FF6B1A',
                               boxShadow:'0 0 8px rgba(255,107,26,.6)', display:'inline-block' }}/>
                Available for projects
              </span>
              <span>Based in Chennai, India</span>
              <span>Working with Brands Worldwide</span>
            </div>

            {/* Capability columns */}
            <div id="capabilities" style={{ marginTop:24, width:'100%',
                                            display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}
              className="sm:grid-cols-3 grid-cols-1">
              {CAPABILITIES.map(cap => (
                <div key={cap.num} style={{ padding:'14px', borderRadius:14,
                                           background:'rgba(28,33,48,.45)',
                                           border:'1px solid rgba(245,240,225,.10)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8,
                                fontSize:'12px', fontWeight:700, color:'#F5F0E1' }}>
                    <span style={{ color:'#FF6B1A' }}>{cap.num}</span>
                    <span>{cap.title}</span>
                  </div>
                  <p style={{ marginTop:6, fontSize:'11px', lineHeight:1.6,
                              color:'rgba(245,240,225,.65)', margin:'6px 0 0' }}>{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════ SELECTED WORK ════ */}
        <section id="work" style={{ marginTop:32, paddingTop:24,
                                    borderTop:'1px solid rgba(245,240,225,.1)' }}>
          {/* Header row */}
          <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center',
                        justifyContent:'space-between', gap:16, marginBottom:20 }}>
            <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:12 }}>
              <span style={{ fontSize:'12px', fontWeight:700, letterSpacing:'.14em',
                             textTransform:'uppercase', color:'#F5F0E1' }}>
                SELECTED WORK ({filteredProjects.length})
              </span>
              <button type="button" onClick={() => setIsUploadOpen(true)}
                style={{ padding:'6px 14px', borderRadius:999,
                         background:'#FF6B1A', color:'#141720',
                         fontSize:'12px', fontWeight:700, border:'none', cursor:'pointer' }}>
                + Upload Project
              </button>
            </div>

            {/* Category filter pills */}
            <div style={{ display:'inline-flex', alignItems:'center', gap:4,
                          padding:4, borderRadius:999,
                          background:'#1C2130', border:'1px solid rgba(245,240,225,.1)',
                          fontSize:'12px' }}>
              {CATEGORIES.map(tab => {
                const on = activeCategory === tab;
                return (
                  <button key={tab} type="button" onClick={() => setActiveCategory(tab)}
                    style={{ padding:'4px 12px', borderRadius:999,
                             fontWeight: on ? 700 : 500, fontSize:'12px',
                             background: on ? '#FF6B1A' : 'transparent',
                             color: on ? '#141720' : 'rgba(245,240,225,.75)',
                             border:'none', cursor:'pointer', transition:'all .18s' }}>
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project cards grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
            {filteredProjects.map(project => (
              <article key={project.id} style={{
                padding:16, borderRadius:20,
                background:'rgba(28,33,48,.65)',
                border:'1px solid rgba(245,240,225,.1)',
                display:'flex', alignItems:'flex-start', gap:16,
                transition:'border-color .2s',
              }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(255,107,26,.4)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(245,240,225,.1)';}}>
                {/* Thumbnail */}
                {project.previewDataUrl ? (
                  <img src={project.previewDataUrl} alt={project.title}
                    style={{ width:80, height:80, borderRadius:12, objectFit:'cover', flexShrink:0,
                             border:'1px solid rgba(245,240,225,.15)' }}/>
                ) : (
                  <div style={{ width:80, height:80, borderRadius:12, flexShrink:0,
                                background:'#141720', border:'1px solid rgba(245,240,225,.1)',
                                display:'flex', alignItems:'center', justifyContent:'center',
                                fontSize:'11px', fontWeight:700, color:'#FF6B1A' }}>{project.category}</div>
                )}
                {/* Text */}
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
                    <span style={{ fontSize:'11px', fontWeight:500, color:'#FF6B1A' }}>{project.code}</span>
                    <button type="button" onClick={() => handleDelete(project.id)}
                      style={{ background:'none', border:'none', fontSize:'11px',
                               color:'rgba(245,240,225,.4)', cursor:'pointer' }}
                      onMouseEnter={e=>{e.currentTarget.style.color='#FF6B1A';}}
                      onMouseLeave={e=>{e.currentTarget.style.color='rgba(245,240,225,.4)';}}>Remove</button>
                  </div>
                  <div style={{ marginTop:3, fontSize:'13px', fontWeight:700, color:'#F5F0E1',
                                overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{project.title}</div>
                  <div style={{ fontSize:'11px', color:'rgba(245,240,225,.6)', marginTop:2 }}>{project.meta}</div>
                  <div style={{ fontSize:'12px', color:'rgba(245,240,225,.8)', marginTop:6,
                                display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{project.summary}</div>
                  <span style={{ display:'inline-block', marginTop:8, fontSize:'12px',
                                 fontWeight:600, color:'#FF6B1A' }}>{project.ctaLabel}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Process strip */}
          <div style={{ marginTop:40, paddingTop:20,
                        borderTop:'1px solid rgba(245,240,225,.1)',
                        display:'flex', flexWrap:'wrap',
                        alignItems:'center', justifyContent:'space-between', gap:16,
                        fontSize:'12px', color:'rgba(245,240,225,.75)' }}>
            <span style={{ padding:'4px 12px', borderRadius:999,
                           background:'#FF6B1A', color:'#141720',
                           fontWeight:700, fontSize:'11px' }}># FEATURED WORK</span>
            <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:12 }}>
              {PROCESS_STEPS.map((step, i) => (
                <React.Fragment key={step}>
                  <span>{step}</span>
                  {i < PROCESS_STEPS.length - 1 && (
                    <span style={{ color:'rgba(245,240,225,.3)' }}>→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Modals ── */}
      {isUploadOpen  && <UploadModal  onClose={() => setIsUploadOpen(false)}  onAdd={handleAddProject} />}
      {isContactOpen && <ContactModal onClose={() => setIsContactOpen(false)} />}
    </div>
  );
}
