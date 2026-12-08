import React, { useState, useEffect, useMemo } from 'react';
import { navigate } from '../router.js';

/* ═══════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════ */
const STORAGE_KEY = 'spikey_portfolio_v2';

const ORBIT_LOGOS = [
  { id:'pr',        name:'Premiere Pro',    src:'/logos/premiere-pro.svg',    glow:'rgba(41,98,255,0.5)'   },
  { id:'ae',        name:'After Effects',   src:'/logos/after-effects.svg',   glow:'rgba(41,98,255,0.5)'   },
  { id:'ai',        name:'Illustrator',     src:'/logos/illustrator.svg',     glow:'rgba(255,107,26,0.5)'  },
  { id:'ps',        name:'Photoshop',       src:'/logos/photoshop.svg',       glow:'rgba(41,98,255,0.5)'   },
  { id:'lr',        name:'Lightroom',       src:'/logos/lightroom.svg',       glow:'rgba(41,98,255,0.5)'   },
  { id:'davinci',   name:'DaVinci Resolve', src:'/logos/davinci-resolve.svg', glow:'rgba(255,107,26,0.45)' },
  { id:'coreldraw', name:'CorelDRAW',       src:'/logos/coreldraw.svg',       glow:'rgba(74,222,128,0.4)'  },
];

const INITIAL_PROJECTS = [
  { id:'p1',  code:'01', title:'Samay — Doctor Booking App',      category:'Design', meta:'UX/UI · Figma · Mobile · 38 Screens',    summary:'Voice-first appointment matching and live clinic arrival timing.',          cta:'View Project ↗' },
  { id:'p2',  code:'02', title:'Motion Reel 2026',                category:'Edit',   meta:'Premiere Pro · After Effects',            summary:'High-tempo launch film with kinetic typography and original sound design.',    cta:'Watch Reel ↗'   },
  { id:'p3',  code:'03', title:'Visual Identity & 3D Asset Pack', category:'Create', meta:'Art Direction · Typography · Visual System',summary:'Cohesive visual assets, badges, and launch graphics for digital creators.', cta:'Explore ↗'      },
  { id:'p4',  code:'04', title:'Neon Market Co. Brand System',    category:'Design', meta:'Logo · Guidelines · Pattern Library',      summary:'Full Y2K-revival streetwear brand — logotype and colour palette.',           cta:'View Project ↗' },
  { id:'p5',  code:'05', title:'Social Cut Series — Instagram',   category:'Edit',   meta:'Reels · Hook Cuts · Music Sync',           summary:'Six-part vertical series — hook-first cuts and text overlays.',              cta:'Watch Reel ↗'   },
  { id:'p6',  code:'06', title:'Spice Route Packaging',           category:'Create', meta:'Die-Cut · Foil Stamp · Illustration',      summary:'Premium subscription box with illustrated wraparound panel.',                cta:'Explore ↗'      },
  { id:'p7',  code:'07', title:'Circuit Studio Brand Identity',   category:'Design', meta:'Monogram · Dark Mode · Motion Variant',    summary:'Dark-mode icon-first identity for a Chennai dev studio.',                   cta:'View Project ↗' },
  { id:'p8',  code:'08', title:'Explainer Loop — Fintech App',    category:'Edit',   meta:'Icon Motion · Loop · 60s',                 summary:'Kinetic explainer with icon transitions for a fintech launch.',              cta:'Watch Reel ↗'   },
  { id:'p9',  code:'09', title:'Drift Skate Brand',               category:'Create', meta:'Zine · Apparel · Sticker Sheet',           summary:'Raw concrete-and-chrome identity for a skate collective.',                  cta:'Explore ↗'      },
  { id:'p10', code:'10', title:'Pop Bloom Logo Design',           category:'Design', meta:'Hand-Lettered · Petal Motif · Ink Stroke', summary:'Hand-lettered logo with ink-stroke petals for an independent florist.',      cta:'View Project ↗' },
  { id:'p11', code:'11', title:'Brand Launch Film',               category:'Edit',   meta:'Color Grade · Lower-Thirds · CTA Cards',   summary:'Product launch film with branded lower-thirds and end cards.',               cta:'Watch Reel ↗'   },
  { id:'p12', code:'12', title:'Gift Box Modular System',         category:'Create', meta:'Modular · Jewellery · Care Card',          summary:'Modular gifting system for a jewellery brand — 3 box sizes, ribbon.',       cta:'Explore ↗'      },
];

const CAPABILITIES = [
  { num:'01', title:'Web & UI/UX',       desc:'Blank-page structures designed for clarity, impact, and conversion.' },
  { num:'02', title:'Video & Motion',    desc:'High-impact edits, custom motion graphics, sound design, and reels.' },
  { num:'03', title:'Creative 3D & Brand', desc:'Product visuals, custom typography, identity systems, and branding.' },
];

const PROCESS = ['01 Discover','02 Creative Concept','03 Build & Edit','04 Launch & Deliver'];
const SKILLS  = ['UI Design','Video Editing','Motion Graphics','3D Art','Branding'];

/* ═══════════════════════════════════════════════
   ORBIT + FLIP CARD  (pure CSS, no framer-motion)
═══════════════════════════════════════════════ */
function HeroCard({ portraitSrc = '/images/spikey-portrait.png' }) {
  const [flipped, setFlipped]   = useState(false);
  const [hovered, setHovered]   = useState(null);
  const toggle  = () => setFlipped(f => !f);
  const onKey   = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } };
  const R = 190;

  return (
    <div style={{ position:'relative', display:'flex', alignItems:'center', justifyContent:'center',
                  width:'clamp(340px,45vw,480px)', aspectRatio:'1/1', userSelect:'none', flexShrink:0 }}>
      <style>{`
        @keyframes orb-cw  { to { transform:rotate(360deg);  } }
        @keyframes orb-ccw { to { transform:rotate(-360deg); } }
        @media (prefers-reduced-motion:reduce){ .orb-spin,.orb-counter{ animation:none!important; } }
      `}</style>

      {/* ambient glows */}
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', top:'-24px', left:'-24px',
        width:220, height:220, borderRadius:'50%', background:'rgba(255,107,26,.18)', filter:'blur(60px)' }}/>
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', bottom:'-24px', right:'-16px',
        width:220, height:220, borderRadius:'50%', background:'rgba(41,98,255,.18)', filter:'blur(60px)' }}/>

      {/* ── LAYER 1 orbit ── */}
      <div style={{ position:'absolute', inset:0, zIndex:10, display:'flex', alignItems:'center',
                    justifyContent:'center', pointerEvents:'none' }}>
        <svg viewBox="0 0 420 420" aria-hidden="true"
          style={{ position:'absolute', width:'96%', height:'96%', overflow:'visible' }}>
          <circle cx="210" cy="210" r="190" fill="none" stroke="rgba(245,240,225,0.16)"
            strokeWidth="1.25" strokeDasharray="4 6"/>
        </svg>
        <div className="orb-spin" style={{ position:'absolute', width:420, height:420, borderRadius:'50%',
            animation:'orb-cw 34s linear infinite',
            animationPlayState: hovered ? 'paused' : 'running' }}>
          {ORBIT_LOGOS.map((logo, i) => {
            const a = (360 / ORBIT_LOGOS.length) * i;
            const isH = hovered === logo.id;
            return (
              <div key={logo.id} style={{ position:'absolute', top:'50%', left:'50%',
                  marginLeft:-20, marginTop:-20,
                  transform:`rotate(${a}deg) translate(${R}px) rotate(-${a}deg)` }}>
                <div className="orb-counter" style={{ animation:'orb-ccw 34s linear infinite',
                    animationPlayState: hovered ? 'paused' : 'running',
                    display:'flex', flexDirection:'column', alignItems:'center', gap:4,
                    cursor:'pointer', pointerEvents:'auto' }}
                  onMouseEnter={() => setHovered(logo.id)}
                  onMouseLeave={() => setHovered(null)}>
                  <div style={{ width:40, height:40, borderRadius:10,
                      background: isH ? 'rgba(16,20,34,.98)' : 'rgba(16,20,34,.82)',
                      border: isH ? `1.5px solid ${logo.glow.replace(/[\d.]+\)$/,'0.9)')}` : '1px solid rgba(255,255,255,.08)',
                      boxShadow: isH ? `0 0 0 2px ${logo.glow},0 0 18px ${logo.glow},0 0 36px ${logo.glow}` : '0 4px 14px rgba(0,0,0,.55)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      backdropFilter:'blur(8px)', transition:'border-color .22s,box-shadow .22s' }}>
                    <img src={logo.src} alt={logo.name} draggable={false} width={26} height={26}
                      style={{ display:'block', objectFit:'contain', pointerEvents:'none',
                               transform: isH ? 'scale(1.15)' : 'scale(1)', transition:'transform .2s',
                               filter: isH ? `drop-shadow(0 0 8px ${logo.glow})` : 'none' }}
                      onError={e => { if(!e.currentTarget.src.endsWith('.png')) e.currentTarget.src=logo.src.replace('.svg','.png'); else e.currentTarget.style.display='none'; }}
                    />
                  </div>
                  {isH && (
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

      {/* ── LAYER 2 flip card ── */}
      <div role="button" tabIndex={0}
        aria-label={flipped ? 'Flip back to portrait' : 'Flip for About Me'}
        onClick={toggle} onKeyDown={onKey}
        style={{ position:'relative', zIndex:20,
                 width:'clamp(250px,28vw,285px)', height:'clamp(345px,38vw,385px)',
                 transform:'rotate(-3deg)', cursor:'pointer', perspective:'1200px', outline:'none', flexShrink:0 }}>
        {/* rim glow */}
        <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:'-1.5px', borderRadius:26,
          background:'linear-gradient(135deg,rgba(255,107,26,.85) 0%,rgba(245,240,225,.15) 50%,rgba(41,98,255,.85) 100%)',
          filter:'blur(1px)', opacity:.92 }}/>
        <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:'-8px', borderRadius:30,
          background:'linear-gradient(135deg,rgba(255,107,26,.22) 0%,transparent 50%,rgba(41,98,255,.22) 100%)',
          filter:'blur(16px)' }}/>
        {/* preserve-3d */}
        <div style={{ position:'relative', width:'100%', height:'100%',
                      transformStyle:'preserve-3d',
                      transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      transition:'transform .65s cubic-bezier(.25,.46,.45,.94)' }}>
          {/* front */}
          <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                        borderRadius:25, overflow:'visible',
                        background:'rgba(20,23,32,.65)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
                        border:'1px solid rgba(245,240,225,.15)',
                        boxShadow:'0 24px 60px rgba(0,0,0,.65), inset 0 1px 1px rgba(245,240,225,.18)',
                        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'flex-end' }}>
            <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:0, borderRadius:25,
              background:'linear-gradient(135deg,rgba(41,98,255,.08) 0%,transparent 50%,rgba(255,107,26,.12) 100%)' }}/>
            <img src={portraitSrc} alt="Spikey portrait" draggable={false}
              style={{ position:'relative', zIndex:10, width:'96%', height:'auto', maxWidth:'none',
                       objectFit:'contain', objectPosition:'bottom',
                       filter:'drop-shadow(0 14px 24px rgba(0,0,0,.65))', pointerEvents:'none' }}
              onError={e => { e.currentTarget.src='/assets/spikey-color-portrait.png'; }}
            />
            <div style={{ position:'absolute', bottom:14, zIndex:20,
                          display:'inline-flex', alignItems:'center', gap:6,
                          padding:'4px 14px', borderRadius:999,
                          background:'rgba(20,23,32,.85)', backdropFilter:'blur(8px)',
                          border:'1px solid rgba(245,240,225,.2)',
                          color:'#F5F0E1', fontSize:'11px', fontWeight:500,
                          letterSpacing:'.06em', whiteSpace:'nowrap',
                          fontFamily:"'Space Grotesk',sans-serif" }}>
              <span style={{ color:'#FF6B1A' }}>↻</span> Flip for About Me
            </div>
          </div>
          {/* back */}
          <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                        transform:'rotateY(180deg)', borderRadius:25,
                        background:'rgba(20,23,32,.90)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
                        border:'1px solid rgba(245,240,225,.2)',
                        boxShadow:'0 24px 60px rgba(0,0,0,.70)',
                        padding:'clamp(18px,3vw,24px)',
                        display:'flex', flexDirection:'column', justifyContent:'space-between',
                        textAlign:'center', overflow:'hidden' }}>
            <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:0, borderRadius:25,
              background:'linear-gradient(135deg,rgba(255,107,26,.10) 0%,transparent 50%,rgba(41,98,255,.12) 100%)' }}/>
            <div style={{ position:'relative', zIndex:1 }}>
              <span style={{ display:'inline-flex', alignItems:'center', gap:4,
                             padding:'4px 12px', borderRadius:999, background:'#FF6B1A',
                             color:'#141720', fontSize:'11px', fontWeight:800,
                             letterSpacing:'.1em', textTransform:'uppercase' }}>✦ About Me</span>
              <div style={{ marginTop:12, fontFamily:"'Space Grotesk',sans-serif", fontWeight:800,
                            fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:'#F5F0E1',
                            letterSpacing:'-.02em', lineHeight:1.1 }}>Siva Nthan</div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'11px',
                            color:'rgba(245,240,225,.7)', marginTop:3 }}>
                Designer · Video Editor · Creator
              </div>
            </div>
            <p style={{ position:'relative', zIndex:1, fontFamily:"'Space Grotesk',sans-serif",
                        fontSize:'11px', lineHeight:1.65, color:'rgba(245,240,225,.85)', margin:0 }}>
              Building bold digital interfaces, clean motion edits, and visual systems from Chennai with a focus on speed and craft.
            </p>
            <div style={{ position:'relative', zIndex:1, display:'flex', flexWrap:'wrap', justifyContent:'center', gap:5 }}>
              {SKILLS.map(s => (
                <span key={s} style={{ padding:'3px 9px', borderRadius:999, fontSize:'11px',
                                       background:'rgba(28,33,48,.8)', color:'rgba(245,240,225,.9)',
                                       border:'1px solid rgba(245,240,225,.15)',
                                       fontFamily:"'Space Grotesk',sans-serif" }}>{s}</span>
              ))}
            </div>
            <div style={{ position:'relative', zIndex:1, fontSize:'11px', color:'rgba(245,240,225,.5)' }}>
              <span style={{ color:'#2962FF' }}>↺</span> Click to flip back
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   UPLOAD MODAL  (localStorage)
═══════════════════════════════════════════════ */
function UploadModal({ onClose, onAdd }) {
  const [title,   setTitle]   = useState('');
  const [cat,     setCat]     = useState('Design');
  const [meta,    setMeta]    = useState('');
  const [summary, setSummary] = useState('');
  const [preview, setPreview] = useState(undefined);

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const handleFile = e => {
    const f = e.target.files?.[0];
    if (!f || f.name.toLowerCase().endsWith('.eps')) return;
    const r = new FileReader();
    r.onload = () => { if (typeof r.result === 'string') setPreview(r.result); };
    r.readAsDataURL(f);
  };

  const inp = { width:'100%', padding:'8px 12px', borderRadius:10, background:'#1C2130',
                border:'1px solid rgba(245,240,225,.15)', color:'#F5F0E1', fontSize:'12px',
                outline:'none', fontFamily:"'Space Grotesk',sans-serif" };

  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position:'fixed', inset:0, zIndex:9000, background:'rgba(0,0,0,.72)',
               backdropFilter:'blur(6px)', display:'flex', alignItems:'center',
               justifyContent:'center', padding:16 }}>
      <div style={{ width:'100%', maxWidth:420, borderRadius:20, background:'#141720',
                    border:'1px solid rgba(245,240,225,.15)', padding:24,
                    boxShadow:'0 32px 80px rgba(0,0,0,.8)' }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:16 }}>
          <div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'1rem', color:'#F5F0E1' }}>Upload Project</div>
            <div style={{ fontSize:'11px', color:'rgba(245,240,225,.55)', marginTop:2 }}>Saved in browser storage — no backend needed</div>
          </div>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'rgba(245,240,225,.5)', fontSize:'1.1rem', cursor:'pointer', lineHeight:1 }}>✕</button>
        </div>
        <form onSubmit={e => { e.preventDefault(); if(!title.trim()) return; onAdd({ title:title.trim(), category:cat, meta:meta.trim(), summary:summary.trim(), preview }); }}
          style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <div>
            <label style={{ display:'block', fontSize:'11px', color:'rgba(245,240,225,.75)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Project Title *</label>
            <input type="text" required placeholder="e.g. Neon Launch Film" value={title} onChange={e=>setTitle(e.target.value)} style={inp}/>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div>
              <label style={{ display:'block', fontSize:'11px', color:'rgba(245,240,225,.75)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Category</label>
              <select value={cat} onChange={e=>setCat(e.target.value)} style={inp}>
                <option value="Design">Design</option>
                <option value="Edit">Edit</option>
                <option value="Create">Create</option>
              </select>
            </div>
            <div>
              <label style={{ display:'block', fontSize:'11px', color:'rgba(245,240,225,.75)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Tools / Role</label>
              <input placeholder="After Effects · Figma" value={meta} onChange={e=>setMeta(e.target.value)} style={inp}/>
            </div>
          </div>
          <div>
            <label style={{ display:'block', fontSize:'11px', color:'rgba(245,240,225,.75)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Short Summary</label>
            <textarea rows={2} placeholder="Brief description…" value={summary} onChange={e=>setSummary(e.target.value)} style={{ ...inp, resize:'vertical' }}/>
          </div>
          <div>
            <label style={{ display:'block', fontSize:'11px', color:'rgba(245,240,225,.75)', marginBottom:4, fontFamily:"'Space Grotesk',sans-serif" }}>Preview Image (.png, .jpg, .webp, .svg)</label>
            <input type="file" accept=".png,.jpg,.jpeg,.webp,.svg" onChange={handleFile}
              style={{ fontSize:'11px', color:'rgba(245,240,225,.65)', cursor:'pointer' }}/>
          </div>
          <div style={{ display:'flex', justifyContent:'flex-end', gap:8, paddingTop:4 }}>
            <button type="button" onClick={onClose}
              style={{ padding:'8px 16px', borderRadius:10, background:'#1C2130', color:'rgba(245,240,225,.75)', fontSize:'12px', border:'none', cursor:'pointer' }}>Cancel</button>
            <button type="submit"
              style={{ padding:'8px 16px', borderRadius:10, background:'#FF6B1A', color:'#141720', fontSize:'12px', fontWeight:700, border:'none', cursor:'pointer' }}>Save Project</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CONTACT MODAL
═══════════════════════════════════════════════ */
function ContactModal({ onClose }) {
  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position:'fixed', inset:0, zIndex:9000, background:'rgba(0,0,0,.72)',
               backdropFilter:'blur(6px)', display:'flex', alignItems:'center',
               justifyContent:'center', padding:16 }}>
      <div style={{ width:'100%', maxWidth:360, borderRadius:20, background:'#141720',
                    border:'1px solid rgba(245,240,225,.15)', padding:24,
                    textAlign:'center', boxShadow:'0 32px 80px rgba(0,0,0,.8)' }}>
        <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'1.2rem', color:'#F5F0E1', marginBottom:6 }}>Let's Work Together</div>
        <div style={{ fontSize:'12px', color:'rgba(245,240,225,.65)', marginBottom:16 }}>Available for design, editing, and creative builds.</div>
        <div style={{ padding:'10px 14px', borderRadius:12, background:'#1C2130', fontSize:'13px', color:'#F5F0E1', marginBottom:16, fontFamily:'monospace' }}>hello@spikey.design</div>
        <button onClick={onClose}
          style={{ width:'100%', padding:'10px', borderRadius:12, background:'#FF6B1A', color:'#141720', fontSize:'12px', fontWeight:700, border:'none', cursor:'pointer' }}>Close</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PROJECT CARD
═══════════════════════════════════════════════ */
function ProjectCard({ project, onDelete }) {
  const [hov, setHov] = useState(false);
  const catColor = project.category === 'Design' ? '#FF6B1A' : project.category === 'Edit' ? '#9999FF' : '#5BBD2B';
  return (
    <article onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ padding:16, borderRadius:18, background:'rgba(28,33,48,.65)',
               border:`1px solid ${hov ? 'rgba(255,107,26,.4)' : 'rgba(245,240,225,.1)'}`,
               display:'flex', alignItems:'flex-start', gap:14,
               transition:'border-color .2s' }}>
      {project.preview ? (
        <img src={project.preview} alt={project.title}
          style={{ width:72, height:72, borderRadius:10, objectFit:'cover', flexShrink:0,
                   border:'1px solid rgba(245,240,225,.12)' }}/>
      ) : (
        <div style={{ width:72, height:72, borderRadius:10, flexShrink:0,
                      background:'#141720', border:'1px solid rgba(245,240,225,.1)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:'10px', fontWeight:700, color:catColor,
                      fontFamily:"'Space Grotesk',sans-serif" }}>{project.category}</div>
      )}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
          <span style={{ fontSize:'10px', fontWeight:500, color:'#FF6B1A',
                         fontFamily:"'Space Grotesk',sans-serif" }}>{project.code} / {project.category}</span>
          <button onClick={() => onDelete(project.id)}
            style={{ background:'none', border:'none', fontSize:'10px',
                     color:'rgba(245,240,225,.35)', cursor:'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.color='#FF6B1A'; }}
            onMouseLeave={e => { e.currentTarget.style.color='rgba(245,240,225,.35)'; }}>Remove</button>
        </div>
        <div style={{ marginTop:3, fontSize:'13px', fontWeight:700, color:'#F5F0E1',
                      overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
                      fontFamily:"'Space Grotesk',sans-serif" }}>{project.title}</div>
        <div style={{ fontSize:'11px', color:'rgba(245,240,225,.55)', marginTop:2,
                      fontFamily:"'Space Grotesk',sans-serif" }}>{project.meta}</div>
        <div style={{ fontSize:'12px', color:'rgba(245,240,225,.78)', marginTop:6, lineHeight:1.5,
                      fontFamily:"'Space Grotesk',sans-serif",
                      display:'-webkit-box', WebkitLineClamp:2,
                      WebkitBoxOrient:'vertical', overflow:'hidden' }}>{project.summary}</div>
        <span style={{ display:'inline-block', marginTop:8, fontSize:'12px',
                       fontWeight:600, color:'#FF6B1A',
                       fontFamily:"'Space Grotesk',sans-serif" }}>{project.cta}</span>
      </div>
    </article>
  );
}

/* ═══════════════════════════════════════════════
   HOME PAGE  — main export
═══════════════════════════════════════════════ */
export default function HomePage({ portraitSrc = '/images/spikey-portrait.png' }) {
  const [uploadOpen,  setUploadOpen]  = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeCat,   setActiveCat]   = useState('All');
  const [projects,    setProjects]    = useState(INITIAL_PROJECTS);
  const [isMenuOpen,  setMenuOpen]    = useState(false);

  /* localStorage persistence */
  useEffect(() => {
    try {
      const s = window.localStorage.getItem(STORAGE_KEY);
      if (s) { const p = JSON.parse(s); if (Array.isArray(p) && p.length) setProjects(p); }
    } catch {}
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)); } catch {}
  }, [projects]);

  const filtered = useMemo(() =>
    activeCat === 'All' ? projects : projects.filter(p => p.category === activeCat),
    [projects, activeCat]
  );

  const addProject = ({ title, category, meta, summary, preview }) => {
    const idx = String(projects.length + 1).padStart(2,'0');
    setProjects(prev => [{
      id: `${Date.now()}`, code: idx,
      title, category,
      meta: meta || `${category} · Local Upload`,
      summary: summary || 'Added via browser control panel.',
      cta: 'View Project ↗', preview,
    }, ...prev]);
    setUploadOpen(false);
  };

  const removeProject = id => setProjects(prev => prev.filter(p => p.id !== id));

  const NAV_LINKS = [
    { label:'Home',     href:'#hero'          },
    { label:'About',    href:'#capabilities'  },
    { label:'Projects', href:'#work'          },
  ];

  return (
    <div style={{ minHeight:'100vh', width:'100%', overflowX:'clip',
                  background:'#141720', color:'#F5F0E1',
                  fontFamily:"'Space Grotesk',sans-serif", position:'relative' }}>

      {/* fixed ambient glows */}
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'fixed', top:'-96px', left:'-96px',
        width:384, height:384, borderRadius:'50%', background:'rgba(255,107,26,.12)', filter:'blur(80px)', zIndex:0 }}/>
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'fixed', bottom:0, right:0,
        width:448, height:448, borderRadius:'50%', background:'rgba(41,98,255,.12)', filter:'blur(80px)', zIndex:0 }}/>

      {/* ── Sticky pill nav ── */}
      <header style={{ position:'sticky', top:20, zIndex:40, display:'flex', justifyContent:'center', padding:'0 16px' }}>
        <nav aria-label="Primary navigation" style={{
          display:'inline-flex', alignItems:'center', gap:20,
          padding:'10px 20px', borderRadius:999,
          background:'rgba(28,33,48,.82)', backdropFilter:'blur(14px)',
          border:'1px solid rgba(245,240,225,.1)', boxShadow:'0 8px 32px rgba(0,0,0,.5)',
        }}>
          {NAV_LINKS.map((l, i) => (
            <a key={l.label} href={l.href}
              style={{ padding: i===0 ? '4px 14px' : '4px 6px',
                       borderRadius:999,
                       background: i===0 ? '#FF6B1A' : 'transparent',
                       color: i===0 ? '#141720' : 'rgba(245,240,225,.8)',
                       fontSize:'12px', fontWeight: i===0 ? 700 : 500,
                       textDecoration:'none', cursor:'pointer', transition:'color .18s' }}
              onMouseEnter={e => { if(i!==0) e.currentTarget.style.color='#F5F0E1'; }}
              onMouseLeave={e => { if(i!==0) e.currentTarget.style.color='rgba(245,240,225,.8)'; }}>
              {l.label}
            </a>
          ))}
          <button onClick={() => setMenuOpen(o=>!o)}
            aria-label="Open upload panel"
            style={{ background:'none', border:'none', fontSize:'15px',
                     color:'rgba(245,240,225,.75)', cursor:'pointer', lineHeight:1 }}>☰</button>
        </nav>
        {/* mobile/menu dropdown for upload */}
        {isMenuOpen && (
          <div style={{ position:'absolute', top:'calc(100% + 8px)', left:'50%', transform:'translateX(-50%)',
                        background:'rgba(20,23,32,.98)', border:'1px solid rgba(245,240,225,.12)',
                        borderRadius:16, padding:'8px 0', boxShadow:'0 20px 40px rgba(0,0,0,.7)',
                        zIndex:50, minWidth:180 }}>
            <button onClick={() => { setUploadOpen(true); setMenuOpen(false); }}
              style={{ display:'block', width:'100%', padding:'10px 20px', background:'none', border:'none',
                       textAlign:'left', fontSize:'13px', color:'#F5F0E1', cursor:'pointer',
                       fontFamily:"'Space Grotesk',sans-serif" }}>+ Upload Project</button>
            <button onClick={() => { setContactOpen(true); setMenuOpen(false); }}
              style={{ display:'block', width:'100%', padding:'10px 20px', background:'none', border:'none',
                       textAlign:'left', fontSize:'13px', color:'#F5F0E1', cursor:'pointer',
                       fontFamily:"'Space Grotesk',sans-serif" }}>Contact</button>
          </div>
        )}
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth:1152, margin:'0 auto', padding:'clamp(16px,3vw,32px) 16px 80px',
                     position:'relative', zIndex:1 }}>

        {/* ════ HERO SECTION ════ */}
        <section id="hero" style={{ display:'grid', gap:'clamp(24px,4vw,48px)',
                                    alignItems:'center', padding:'clamp(16px,3vw,32px) 0 clamp(32px,5vw,56px)' }}
          className="grid-cols-1 lg:grid-cols-2">

          {/* Left — orbit + flip card */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center',
                        minHeight:'clamp(380px,45vw,500px)' }}>
            <HeroCard portraitSrc={portraitSrc}/>
          </div>

          {/* Right — SPIKEY, loading bar, availability, capabilities */}
          <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
            {/* Let's Talk */}
            <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16 }}>
              <button onClick={() => setContactOpen(true)}
                style={{ padding:'8px 20px', borderRadius:999, background:'#FF6B1A',
                         color:'#141720', fontSize:'12px', fontWeight:700,
                         border:'none', cursor:'pointer',
                         boxShadow:'0 0 24px rgba(255,107,26,.45)', letterSpacing:'.03em' }}
                onMouseEnter={e=>{ e.currentTarget.style.filter='brightness(1.1)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.filter='none'; }}>
                Let's Talk ↗
              </button>
            </div>

            {/* SPIKEY heading */}
            <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800,
                         fontSize:'clamp(3.4rem,8.5vw,5.8rem)', letterSpacing:'-.03em',
                         color:'#F5F0E1', lineHeight:1, margin:0 }}>SPIKEY</h1>

            {/* Segmented loading bar */}
            <div style={{ marginTop:14 }}>
              <div style={{ display:'flex', alignItems:'center', gap:3 }}>
                {Array.from({ length:11 }).map((_,i) => (
                  <span key={i} style={{ width:10, height:10, borderRadius:2,
                                         background: i < 7 ? '#FF6B1A' : 'rgba(245,240,225,.15)' }}/>
                ))}
              </div>
              <p style={{ marginTop:5, fontSize:'10px', letterSpacing:'.22em',
                          color:'rgba(245,240,225,.45)', textTransform:'uppercase',
                          fontFamily:"'Space Grotesk',sans-serif", margin:'5px 0 0' }}>LOADING...</p>
            </div>

            {/* Availability strip */}
            <div style={{ marginTop:20, padding:'11px 16px', borderRadius:14,
                          background:'rgba(28,33,48,.60)', border:'1px solid rgba(245,240,225,.1)',
                          display:'flex', flexWrap:'wrap', alignItems:'center',
                          gap:12, fontSize:'12px', color:'rgba(245,240,225,.75)' }}>
              <span style={{ display:'flex', alignItems:'center', gap:7, fontWeight:500, color:'#F5F0E1' }}>
                <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF6B1A',
                               boxShadow:'0 0 7px rgba(255,107,26,.7)', display:'inline-block' }}/>
                Available for projects
              </span>
              <span style={{ color:'rgba(245,240,225,.4)' }}>|</span>
              <span>Based in Chennai, India</span>
              <span style={{ color:'rgba(245,240,225,.4)' }}>|</span>
              <span>Working with Brands Worldwide</span>
            </div>

            {/* Capabilities 3-col */}
            <div id="capabilities" style={{ marginTop:20, display:'grid',
                                            gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
              {CAPABILITIES.map(c => (
                <div key={c.num} style={{ padding:'12px 14px', borderRadius:14,
                                         background:'rgba(28,33,48,.45)',
                                         border:'1px solid rgba(245,240,225,.09)' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:7,
                                fontSize:'12px', fontWeight:700, color:'#F5F0E1',
                                fontFamily:"'Space Grotesk',sans-serif" }}>
                    <span style={{ color:'#FF6B1A' }}>{c.num}</span>
                    <span>{c.title}</span>
                  </div>
                  <p style={{ margin:'6px 0 0', fontSize:'11px', lineHeight:1.6,
                              color:'rgba(245,240,225,.60)',
                              fontFamily:"'Space Grotesk',sans-serif" }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════ SELECTED WORK ════ */}
        <section id="work" style={{ marginTop:28, paddingTop:24,
                                    borderTop:'1px solid rgba(245,240,225,.1)' }}>
          {/* header row */}
          <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center',
                        justifyContent:'space-between', gap:14, marginBottom:18 }}>
            <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:10 }}>
              <span style={{ fontSize:'12px', fontWeight:700, letterSpacing:'.14em',
                             textTransform:'uppercase', color:'#F5F0E1',
                             fontFamily:"'Space Grotesk',sans-serif" }}>
                SELECTED WORK ({filtered.length})
              </span>
              <button onClick={() => setUploadOpen(true)}
                style={{ padding:'5px 14px', borderRadius:999, background:'#FF6B1A',
                         color:'#141720', fontSize:'12px', fontWeight:700,
                         border:'none', cursor:'pointer' }}>+ Upload Project</button>
            </div>
            {/* filter pills */}
            <div style={{ display:'inline-flex', alignItems:'center', gap:4, padding:4,
                          borderRadius:999, background:'#1C2130',
                          border:'1px solid rgba(245,240,225,.1)' }}>
              {['All','Design','Edit','Create'].map(tab => {
                const on = activeCat === tab;
                return (
                  <button key={tab} onClick={() => setActiveCat(tab)}
                    style={{ padding:'4px 14px', borderRadius:999, fontSize:'12px',
                             fontWeight: on ? 700 : 500, border:'none', cursor:'pointer',
                             background: on ? '#FF6B1A' : 'transparent',
                             color: on ? '#141720' : 'rgba(245,240,225,.72)',
                             transition:'all .15s', fontFamily:"'Space Grotesk',sans-serif" }}>
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* project grid */}
          <div style={{ display:'grid',
                        gridTemplateColumns:'repeat(auto-fill, minmax(min(100%,340px),1fr))',
                        gap:14 }}>
            {filtered.map(p => <ProjectCard key={p.id} project={p} onDelete={removeProject}/>)}
          </div>

          {/* process strip */}
          <div style={{ marginTop:40, paddingTop:18,
                        borderTop:'1px solid rgba(245,240,225,.1)',
                        display:'flex', flexWrap:'wrap', alignItems:'center',
                        justifyContent:'space-between', gap:14,
                        fontSize:'12px', color:'rgba(245,240,225,.7)',
                        fontFamily:"'Space Grotesk',sans-serif" }}>
            <span style={{ padding:'4px 12px', borderRadius:999, background:'#FF6B1A',
                           color:'#141720', fontWeight:700, fontSize:'11px' }}># FEATURED WORK</span>
            <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:10 }}>
              {PROCESS.map((s, i) => (
                <React.Fragment key={s}>
                  <span>{s}</span>
                  {i < PROCESS.length - 1 && <span style={{ color:'rgba(245,240,225,.28)' }}>→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Modals ── */}
      {uploadOpen  && <UploadModal  onClose={() => setUploadOpen(false)}  onAdd={addProject}/>}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)}/>}
    </div>
  );
}
