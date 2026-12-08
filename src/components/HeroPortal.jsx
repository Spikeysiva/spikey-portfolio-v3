import React, { useState, useRef, useEffect } from 'react';
import TechText from './TechText';

/* ─── constants ───────────────────────────────────────── */
const MODES = ['Design', 'Edit', 'Create'];

/* ─── micro: 8-bit pixel bar ──────────────────────────── */
function PixelBar({ n = 6, total = 9 }) {
  return (
    <div style={{ display:'flex', gap:3 }}>
      {Array.from({ length: total }).map((_,i) => (
        <span key={i} style={{
          display:'block', width:13, height:13, borderRadius:2,
          background: i < n
            ? 'linear-gradient(180deg,#FF8533 0%,#FF6B1A 100%)'
            : 'rgba(255,107,26,.1)',
          border:`1px solid ${i < n ? 'rgba(255,107,26,.55)' : 'rgba(255,107,26,.12)'}`,
          boxShadow: i < n ? '0 0 5px rgba(255,107,26,.4)' : 'none',
          transition:'background .15s, box-shadow .15s',
        }}/>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CONTACT MODAL
   z-50, backdrop-blur, ESC + ✕ + click-outside to close.
   Working form with Name / Email / Service / Brief +
   instant confirmation state + direct contact links.
═══════════════════════════════════════════════════════ */
function ContactModal({ open, onClose }) {
  const [form,    setForm]    = useState({ name:'', email:'', service:'Design', brief:'' });
  const [sent,    setSent]    = useState(false);
  const [sending, setSending] = useState(false);
  const backdropRef = useRef(null);

  /* ESC to close */
  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);

  /* Reset form when reopened */
  useEffect(() => { if (open) { setSent(false); setForm({ name:'', email:'', service:'Design', brief:'' }); } }, [open]);

  /* Lock body scroll while open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const handleChange = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSend = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSending(true);
    /* Simulate async send — replace with real API call if needed */
    setTimeout(() => { setSending(false); setSent(true); }, 1200);
  };

  /* Click-outside backdrop */
  const handleBackdrop = (e) => { if (e.target === backdropRef.current) onClose(); };

  const inputStyle = {
    width:'100%', background:'rgba(255,255,255,.05)',
    border:'1px solid rgba(255,255,255,.12)',
    borderRadius:10, padding:'11px 14px',
    fontFamily:"'Space Grotesk',sans-serif", fontWeight:500, fontSize:'.88rem',
    color:'#F5F0E1', outline:'none', transition:'border-color .18s',
  };

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdrop}
      style={{
        position:'fixed', inset:0, zIndex:9000,
        background:'rgba(8,10,18,.82)', backdropFilter:'blur(10px)',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:16,
        animation:'fadeIn .18s ease',
      }}
    >
      <div style={{
        width:'100%', maxWidth:520, maxHeight:'92vh', overflowY:'auto',
        background:'#141720',
        border:'1px solid rgba(255,107,26,.22)',
        borderRadius:24,
        padding:'clamp(24px,4vw,36px)',
        position:'relative',
        boxShadow:'0 32px 80px rgba(0,0,0,.8), 0 0 0 1px rgba(255,255,255,.04)',
        animation:'slideUp .22s ease',
      }}>
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact form"
          style={{
            position:'absolute', top:16, right:16,
            background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.1)',
            borderRadius:'50%', width:34, height:34, cursor:'pointer',
            display:'flex', alignItems:'center', justifyContent:'center',
            color:'rgba(245,240,225,.7)', fontSize:'1rem', transition:'all .18s',
          }}
          onMouseEnter={e=>{ e.currentTarget.style.background='rgba(255,107,26,.2)'; e.currentTarget.style.color='#FF6B1A'; }}
          onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,.07)'; e.currentTarget.style.color='rgba(245,240,225,.7)'; }}
        >✕</button>

        {/* Header */}
        <div style={{ marginBottom:24 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF6B1A', display:'inline-block', boxShadow:'0 0 8px rgba(255,107,26,.8)' }}/>
            <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.65rem', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(245,240,225,.5)' }}>Get In Touch</span>
          </div>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(1.5rem,3.5vw,2rem)', color:'#F5F0E1', letterSpacing:'-.02em', margin:0 }}>
            Let's Build Something <span style={{ color:'#FF6B1A' }}>Amazing</span>
          </h2>
        </div>

        {sent ? (
          /* ── Success state ── */
          <div style={{ textAlign:'center', padding:'32px 0' }}>
            <div style={{ fontSize:'2.4rem', marginBottom:12 }}>✦</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'1.15rem', color:'#F5F0E1', marginBottom:8 }}>Message Sent!</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:400, fontSize:'.88rem', color:'rgba(245,240,225,.6)', marginBottom:24 }}>
              Thanks {form.name.split(' ')[0] || 'there'}! I'll get back to you within 24 hours.
            </div>
            <button
              type="button"
              onClick={onClose}
              style={{ background:'#FF6B1A', color:'#080A12', border:'none', borderRadius:999, padding:'10px 28px', fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.88rem', cursor:'pointer', boxShadow:'0 0 18px rgba(255,107,26,.4)' }}
            >Close ✓</button>
          </div>
        ) : (
          /* ── Form ── */
          <form onSubmit={handleSend}>
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

              {/* Name */}
              <div>
                <label style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'.72rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.45)', display:'block', marginBottom:5 }}>Your Name *</label>
                <input
                  type="text" required
                  placeholder="e.g. Arjun Kumar"
                  value={form.name}
                  onChange={e => handleChange('name', e.target.value)}
                  style={inputStyle}
                  onFocus={e=>{ e.target.style.borderColor='rgba(255,107,26,.5)'; }}
                  onBlur={e=>{  e.target.style.borderColor='rgba(255,255,255,.12)'; }}
                />
              </div>

              {/* Email */}
              <div>
                <label style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'.72rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.45)', display:'block', marginBottom:5 }}>Email Address *</label>
                <input
                  type="email" required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => handleChange('email', e.target.value)}
                  style={inputStyle}
                  onFocus={e=>{ e.target.style.borderColor='rgba(255,107,26,.5)'; }}
                  onBlur={e=>{  e.target.style.borderColor='rgba(255,255,255,.12)'; }}
                />
              </div>

              {/* Service selector */}
              <div>
                <label style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'.72rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.45)', display:'block', marginBottom:8 }}>Service Needed</label>
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  {['Design','Edit','Create'].map(svc => {
                    const on = form.service === svc;
                    return (
                      <button
                        key={svc} type="button"
                        onClick={() => handleChange('service', svc)}
                        style={{
                          padding:'7px 18px', borderRadius:999,
                          fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.78rem',
                          cursor:'pointer', transition:'all .15s',
                          background: on ? '#FF6B1A' : 'rgba(255,255,255,.06)',
                          color: on ? '#080A12' : 'rgba(245,240,225,.75)',
                          border: on ? '1.5px solid #FF8533' : '1.5px solid rgba(255,255,255,.12)',
                          boxShadow: on ? '0 0 14px rgba(255,107,26,.4)' : 'none',
                        }}
                      >{svc}</button>
                    );
                  })}
                </div>
              </div>

              {/* Brief */}
              <div>
                <label style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'.72rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.45)', display:'block', marginBottom:5 }}>Project Brief</label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project — scope, timeline, goals..."
                  value={form.brief}
                  onChange={e => handleChange('brief', e.target.value)}
                  style={{ ...inputStyle, resize:'vertical', minHeight:96 }}
                  onFocus={e=>{ e.target.style.borderColor='rgba(255,107,26,.5)'; }}
                  onBlur={e=>{  e.target.style.borderColor='rgba(255,255,255,.12)'; }}
                />
              </div>

              {/* Send button */}
              <button
                type="submit"
                disabled={sending}
                style={{
                  background:'linear-gradient(135deg,#FF6B1A 0%,#FF8533 100%)',
                  color:'#080A12', border:'none', borderRadius:999,
                  padding:'13px 28px', cursor:sending?'wait':'pointer',
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.92rem',
                  letterSpacing:'.02em', display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                  boxShadow:'0 0 20px rgba(255,107,26,.4)', transition:'opacity .2s',
                  opacity: sending ? .7 : 1,
                }}
              >
                {sending ? 'Sending…' : 'Send Message ↗'}
              </button>
            </div>
          </form>
        )}

        {/* Divider */}
        <div style={{ display:'flex', alignItems:'center', gap:12, margin:'24px 0 20px' }}>
          <div style={{ flex:1, height:1, background:'rgba(255,255,255,.07)' }}/>
          <span style={{ fontFamily:'monospace', fontSize:'.62rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.3)' }}>or reach out directly</span>
          <div style={{ flex:1, height:1, background:'rgba(255,255,255,.07)' }}/>
        </div>

        {/* Direct contact links */}
        <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
          <a
            href="mailto:hello@spikey.design"
            style={{
              flex:1, minWidth:120, display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              background:'rgba(41,98,255,.12)', border:'1px solid rgba(41,98,255,.3)',
              borderRadius:12, padding:'11px 16px', textDecoration:'none',
              fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.8rem', color:'rgba(245,240,225,.85)',
              transition:'border-color .18s',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(41,98,255,.65)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(41,98,255,.3)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3" stroke="#2962FF" strokeWidth="2"/><path d="M2 7l10 7 10-7" stroke="#2962FF" strokeWidth="2" strokeLinecap="round"/></svg>
            Email Me
          </a>
          <a
            href="https://wa.me/919999999999"
            target="_blank" rel="noopener noreferrer"
            style={{
              flex:1, minWidth:120, display:'flex', alignItems:'center', justifyContent:'center', gap:8,
              background:'rgba(37,211,102,.1)', border:'1px solid rgba(37,211,102,.25)',
              borderRadius:12, padding:'11px 16px', textDecoration:'none',
              fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.8rem', color:'rgba(245,240,225,.85)',
              transition:'border-color .18s',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(37,211,102,.55)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(37,211,102,.25)'; }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.52 3.48A11.93 11.93 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.97L0 24l6.22-1.57A11.95 11.95 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52Z" fill="#25D366"/><path d="M17.47 14.38c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47H8.4c-.16 0-.43.06-.65.3-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.55.13.16 1.73 2.64 4.19 3.7.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32Z" fill="#fff"/></svg>
            WhatsApp
          </a>
        </div>

      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   ORBITAL PORTRAIT + FLIP CARD  v3
   ─────────────────────────────────────────────────────
   Direct port of the shared TypeScript component:
   • Orbit: CSS rotate(360deg)/32s on container,
            counter-rotate(-360deg) per icon to stay upright
   • Icons: dark rounded-square chip (matches screenshot)
   • Card:  orange→cobalt rim gradient glow, backdrop-blur,
            preserve-3d CSS flip, 0.65s spring cubic
   • Layers: orbit z:10 behind card z:20
═══════════════════════════════════════════════════════ */

/* Logo slugs + brand colours — Docker/React/Blender/Figma excluded */
const ORBIT_LOGOS = [
  { id:'pr',        name:'Premiere Pro',    src:'/logos/premiere-pro.svg',    glow:'rgba(153,153,255,0.5)' },
  { id:'ae',        name:'After Effects',   src:'/logos/after-effects.svg',   glow:'rgba(153,153,255,0.5)' },
  { id:'ai',        name:'Illustrator',     src:'/logos/illustrator.svg',     glow:'rgba(255,107,26,0.55)' },
  { id:'ps',        name:'Photoshop',       src:'/logos/photoshop.svg',       glow:'rgba(49,168,255,0.55)' },
  { id:'lr',        name:'Lightroom',       src:'/logos/lightroom.svg',       glow:'rgba(49,168,255,0.55)' },
  { id:'davinci',   name:'DaVinci Resolve', src:'/logos/davinci-resolve.svg', glow:'rgba(255,107,26,0.4)'  },
  { id:'coreldraw', name:'CorelDRAW',       src:'/logos/coreldraw.svg',       glow:'rgba(74,222,128,0.5)'  },
];

const SKILLS = ['UI Design','Video Editing','Motion Graphics','3D Art','Branding'];

function PortraitFrame({ portraitSrc = '/images/spikey-portrait.png' }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  const toggle = () => setIsFlipped(f => !f);
  const onKey  = (e) => { if (e.key==='Enter'||e.key===' '){e.preventDefault();toggle();} };

  /* orbit radius — just outside the card perimeter, matching screenshot */
  const R = 190;

  return (
    <>
      {/* keyframes — injected once */}
      <style>{`
        @keyframes orbit-spin     { to { transform: rotate(360deg);  } }
        @keyframes orbit-unspin   { to { transform: rotate(-360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .orbit-track, .orbit-icon-wrap { animation: none !important; }
        }
      `}</style>

      <div style={{
        position:'relative',
        display:'flex', alignItems:'center', justifyContent:'center',
        width:'clamp(380px,48vw,520px)',
        aspectRatio:'1/1',
        userSelect:'none',
        flexShrink:0,
      }}>

        {/* ── Ambient glows ── */}
        <div aria-hidden="true" style={{
          pointerEvents:'none', position:'absolute',
          top:'-24px', left:'-24px',
          width:220, height:220, borderRadius:'50%',
          background:'rgba(255,107,26,.18)', filter:'blur(60px)',
        }}/>
        <div aria-hidden="true" style={{
          pointerEvents:'none', position:'absolute',
          bottom:'-24px', right:'-16px',
          width:220, height:220, borderRadius:'50%',
          background:'rgba(41,98,255,.18)', filter:'blur(60px)',
        }}/>

        {/* ════════════════════════════════════════════
            LAYER 1 — Orbit ring + spinning logo loop
            z:10, sits behind the glass card
        ════════════════════════════════════════════ */}
        <div style={{
          position:'absolute', inset:0, zIndex:10,
          display:'flex', alignItems:'center', justifyContent:'center',
          pointerEvents:'none',
        }}>
          {/* Dashed orbit track SVG */}
          <svg viewBox="0 0 420 420" aria-hidden="true"
            style={{ position:'absolute', width:'96%', height:'96%', overflow:'visible' }}>
            <circle cx="210" cy="210" r="190"
              fill="none" stroke="rgba(245,240,225,0.16)"
              strokeWidth="1.25" strokeDasharray="4 6"/>
          </svg>

          {/* Spinning container */}
          <div
            className="orbit-track"
            style={{
              position:'absolute',
              width:420, height:420,
              borderRadius:'50%',
              animation: `orbit-spin 32s linear infinite`,
              animationPlayState: hoveredId ? 'paused' : 'running',
            }}
          >
            {ORBIT_LOGOS.map((logo, i) => {
              const angleDeg = (360 / ORBIT_LOGOS.length) * i;
              const isHov = hoveredId === logo.id;
              return (
                <div
                  key={logo.id}
                  style={{
                    position:'absolute',
                    top:'50%', left:'50%',
                    marginLeft:-20, marginTop:-20,
                    transform:`rotate(${angleDeg}deg) translate(${R}px) rotate(-${angleDeg}deg)`,
                  }}
                >
                  {/* Counter-rotation wrapper — icon stays upright */}
                  <div
                    className="orbit-icon-wrap"
                    style={{
                      animation:`orbit-unspin 32s linear infinite`,
                      animationPlayState: hoveredId ? 'paused' : 'running',
                      display:'flex', flexDirection:'column', alignItems:'center',
                      gap:5, cursor:'pointer', pointerEvents:'auto',
                    }}
                    onMouseEnter={() => setHoveredId(logo.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    {/* Dark rounded-square badge chip — matches screenshot exactly */}
                    <div style={{
                      width:40, height:40,
                      borderRadius:10,
                      background: isHov ? 'rgba(16,20,34,0.98)' : 'rgba(16,20,34,0.82)',
                      border: isHov
                        ? `1.5px solid ${logo.glow.replace(/[\d.]+\)$/,'0.9)')}`
                        : '1px solid rgba(255,255,255,0.08)',
                      boxShadow: isHov
                        ? `0 0 0 2px ${logo.glow},0 0 18px ${logo.glow},0 0 36px ${logo.glow}`
                        : '0 4px 14px rgba(0,0,0,.55)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      backdropFilter:'blur(8px)',
                      transition:'border-color .22s,box-shadow .22s,background .22s',
                    }}>
                      <img
                        src={logo.src} alt={logo.name} draggable={false}
                        width={26} height={26}
                        style={{
                          display:'block', objectFit:'contain',
                          pointerEvents:'none', userSelect:'none',
                          transform: isHov ? 'scale(1.15)' : 'scale(1)',
                          transition:'transform .2s, filter .2s',
                          filter: isHov
                            ? `drop-shadow(0 0 8px ${logo.glow})`
                            : 'none',
                        }}
                        onError={e => {
                          if (!e.currentTarget.src.endsWith('.png'))
                            e.currentTarget.src = logo.src.replace('.svg','.png');
                          else e.currentTarget.style.display='none';
                        }}
                      />
                    </div>
                    {/* Hover label */}
                    {isHov && (
                      <span style={{
                        padding:'2px 10px', borderRadius:999,
                        fontSize:'11px', fontWeight:600, letterSpacing:'.04em',
                        whiteSpace:'nowrap',
                        background:'rgba(20,23,32,.96)',
                        color:'#F5F0E1',
                        border:`1px solid ${logo.glow.replace(/[\d.]+\)$/,'0.5)')}`,
                        boxShadow:'0 4px 14px rgba(0,0,0,.5)',
                        fontFamily:"'Space Grotesk',sans-serif",
                      }}>{logo.name}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ════════════════════════════════════════════
            LAYER 2 — Large tilted frosted-glass flip card
            z:20, sits above the orbit ring
        ════════════════════════════════════════════ */}
        <div
          role="button" tabIndex={0}
          aria-label={isFlipped ? 'Flip card back to portrait' : 'Flip card to view About Me'}
          onClick={toggle} onKeyDown={onKey}
          style={{
            position:'relative', zIndex:20,
            width:'clamp(260px,30vw,300px)',
            height:'clamp(348px,40vw,400px)',
            transform:'rotate(-3deg)',
            cursor:'pointer',
            perspective:'1200px',
            flexShrink:0,
            outline:'none',
          }}
        >
          {/* Outer orange→cobalt rim glow */}
          <div aria-hidden="true" style={{
            pointerEvents:'none', position:'absolute',
            inset:'-1.5px', borderRadius:28,
            background:'linear-gradient(135deg,rgba(255,107,26,.8) 0%,rgba(245,240,225,.22) 50%,rgba(41,98,255,.8) 100%)',
            filter:'blur(1px)', opacity:.92,
          }}/>
          <div aria-hidden="true" style={{
            pointerEvents:'none', position:'absolute',
            inset:'-8px', borderRadius:32,
            background:'linear-gradient(135deg,rgba(255,107,26,.22) 0%,transparent 50%,rgba(41,98,255,.22) 100%)',
            filter:'blur(16px)',
          }}/>

          {/* preserve-3d inner — flips on click */}
          <div style={{
            position:'relative', width:'100%', height:'100%',
            transformStyle:'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition:'transform .65s cubic-bezier(.25,.46,.45,.94)',
          }}>

            {/* ── FRONT FACE ── frosted glass + cutout portrait ── */}
            <div style={{
              position:'absolute', inset:0,
              backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
              borderRadius:27,
              background:'rgba(20,23,32,.60)',
              backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
              border:'1px solid rgba(245,240,225,.15)',
              boxShadow:'0 24px 60px rgba(0,0,0,.65), inset 0 1px 1px rgba(245,240,225,.18)',
              display:'flex', flexDirection:'column',
              alignItems:'center', justifyContent:'flex-end',
              overflow:'visible',
            }}>
              {/* Subtle inner glass sheen */}
              <div aria-hidden="true" style={{
                pointerEvents:'none', position:'absolute', inset:0,
                borderRadius:27,
                background:'linear-gradient(135deg,rgba(41,98,255,.08) 0%,transparent 50%,rgba(255,107,26,.12) 100%)',
              }}/>
              {/* Portrait cutout */}
              <img
                src={portraitSrc} alt="Spikey portrait"
                draggable={false}
                style={{
                  position:'relative', zIndex:10,
                  width:'94%', height:'auto', maxWidth:'none',
                  objectFit:'contain', objectPosition:'bottom',
                  filter:'drop-shadow(0 14px 24px rgba(0,0,0,.60))',
                  pointerEvents:'none',
                }}
                onError={e => { e.currentTarget.src='/assets/spikey-color-portrait.png'; }}
              />
              {/* Flip hint */}
              <div style={{
                position:'absolute', bottom:14, zIndex:20,
                display:'inline-flex', alignItems:'center', gap:6,
                padding:'4px 14px', borderRadius:999,
                background:'rgba(20,23,32,.82)', backdropFilter:'blur(8px)',
                border:'1px solid rgba(245,240,225,.2)',
                color:'#F5F0E1', fontSize:'11px', fontWeight:500,
                letterSpacing:'.06em', whiteSpace:'nowrap',
                fontFamily:"'Space Grotesk',sans-serif",
                boxShadow:'0 4px 14px rgba(0,0,0,.45)',
              }}>
                <span style={{color:'#FF6B1A'}}>↻</span>
                Flip for About Me
              </div>
            </div>

            {/* ── BACK FACE ── About Me bio card ── */}
            <div style={{
              position:'absolute', inset:0,
              backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
              transform:'rotateY(180deg)',
              borderRadius:27,
              background:'rgba(20,23,32,.88)',
              backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
              border:'1px solid rgba(245,240,225,.2)',
              boxShadow:'0 24px 60px rgba(0,0,0,.70), inset 0 1px 1px rgba(245,240,225,.18)',
              padding:'clamp(20px,3vw,28px)',
              display:'flex', flexDirection:'column',
              justifyContent:'space-between',
              overflow:'hidden',
            }}>
              <div aria-hidden="true" style={{
                pointerEvents:'none', position:'absolute', inset:0,
                borderRadius:27,
                background:'linear-gradient(135deg,rgba(255,107,26,.10) 0%,transparent 50%,rgba(41,98,255,.12) 100%)',
              }}/>

              {/* Top content */}
              <div style={{ position:'relative', zIndex:1 }}>
                {/* Orange/cobalt top bar */}
                <div style={{ height:3, background:'linear-gradient(90deg,#FF6B1A,#2962FF)',
                              borderRadius:2, marginBottom:16 }}/>
                {/* ABOUT ME badge */}
                <div style={{ marginBottom:14 }}>
                  <span style={{
                    background:'#FF6B1A', color:'#080A12',
                    borderRadius:999, padding:'4px 14px',
                    fontFamily:"'Space Grotesk',sans-serif",
                    fontWeight:800, fontSize:'.62rem', letterSpacing:'.1em',
                  }}>ABOUT ME</span>
                </div>
                {/* Name */}
                <div style={{
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:900,
                  fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:'#F5F0E1',
                  letterSpacing:'-.02em', lineHeight:1.1, marginBottom:4,
                }}>Spikey</div>
                {/* Role */}
                <div style={{
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
                  fontSize:'.62rem', letterSpacing:'.12em', textTransform:'uppercase',
                  color:'#FF6B1A', marginBottom:14,
                }}>Designer · Editor · Creator</div>
                {/* Bio */}
                <p style={{
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:400,
                  fontSize:'.72rem', lineHeight:1.65,
                  color:'rgba(245,240,225,.72)', margin:0,
                }}>
                  I craft visual identities, motion graphics, and immersive digital
                  experiences. Based in Chennai — working with brands worldwide.
                </p>
              </div>

              {/* Skill tags + flip cue */}
              <div style={{ position:'relative', zIndex:1 }}>
                <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:14 }}>
                  {SKILLS.map(tag => (
                    <span key={tag} style={{
                      fontFamily:"'Space Grotesk',sans-serif",
                      fontWeight:600, fontSize:'.58rem', letterSpacing:'.05em',
                      background:'rgba(255,255,255,.07)',
                      border:'1px solid rgba(255,255,255,.12)',
                      borderRadius:999, padding:'3px 9px',
                      color:'rgba(245,240,225,.82)',
                    }}>{tag}</span>
                  ))}
                </div>
                <div style={{
                  textAlign:'center',
                  fontFamily:"'Space Grotesk',sans-serif",
                  fontWeight:600, fontSize:'.55rem', letterSpacing:'.1em',
                  color:'rgba(245,240,225,.38)',
                }}>↺ Click to flip back</div>
              </div>
            </div>

          </div>{/* end preserve-3d */}
        </div>{/* end flip card */}

      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [bars,        setBars]        = useState(6);
  const [boost,       setBoost]       = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const rechargeRef = useRef(null);
  const recharge = () => {
    if (rechargeRef.current) return;
    setBoost(false); setBars(1);
    let s = 1;
    rechargeRef.current = setInterval(() => {
      s++; setBars(s);
      if (s >= 9) {
        clearInterval(rechargeRef.current);
        rechargeRef.current = null;
        setBoost(true);
        setTimeout(() => { setBoost(false); setBars(6); }, 900);
      }
    }, 85);
  };

  return (
    <>
      {/* ── Contact modal ── */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <section
        id="home"
        style={{ position: 'relative', overflowX: 'clip', paddingBottom: 16 }}
      >
        {/* ── minimal CSS ── */}
        <style>{`
          @media (prefers-reduced-motion: reduce) {
            svg ellipse { stroke-dasharray: none; }
          }
        `}</style>

        {/* ── Ambient orange/cobalt wash ── */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          background:
            'radial-gradient(38% 42% at 10% 28%, rgba(255,107,26,.15) 0%, transparent 70%),' +
            'radial-gradient(34% 40% at 90% 65%, rgba(41,98,255,.13) 0%, transparent 70%),' +
            'radial-gradient(22% 24% at 52% 6%,  rgba(245,240,225,.05) 0%, transparent 68%)',
        }}/>

        {/* ── Split two-column layout ── */}
        <div
          className="relative flex flex-col lg:flex-row gap-6 items-center"
          style={{
            minHeight: 'clamp(360px,58vw,540px)',
            padding: 'clamp(8px,2vw,24px) clamp(16px,3vw,36px) 0',
            zIndex: 1,
          }}
        >

          {/* LEFT — portrait + tools overlay */}
          <div
            className="flex-1 lg:max-w-[52%] relative flex items-center justify-center"
            style={{ minHeight: 'clamp(300px,44vw,520px)' }}
          >
            <PortraitFrame portraitSrc="/images/spikey-portrait.png" />
          </div>

          {/* RIGHT — Let's Talk (right-aligned above SPIKEY) + SPIKEY wordmark + LOADING bar */}
          <div className="flex-1 lg:max-w-[52%] flex flex-col justify-center gap-2 py-2">

            {/* "Let's Talk ↗" pinned to the RIGHT edge, sitting above the wordmark */}
            <div style={{ display:'flex', justifyContent:'flex-end' }}>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                style={{
                  display:'inline-flex', alignItems:'center', gap:8,
                  background:'#FF6B1A',
                  border:'none', borderRadius:999,
                  padding:'10px 22px',
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:800,
                  fontSize:'.9rem', letterSpacing:'.02em',
                  color:'#080A12', cursor:'pointer',
                  boxShadow:'0 0 22px rgba(255,107,26,.45)',
                  transition:'box-shadow .2s, transform .15s',
                }}
                onMouseEnter={e=>{ e.currentTarget.style.boxShadow='0 0 34px rgba(255,107,26,.65)'; e.currentTarget.style.transform='translateY(-1px)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.boxShadow='0 0 22px rgba(255,107,26,.45)'; e.currentTarget.style.transform='none'; }}
              >
                Let's Talk
                <span style={{ fontSize:'1.1rem', fontWeight:900, letterSpacing:0 }}>↗</span>
              </button>
            </div>

            {/* TechText SPIKEY wordmark */}
            <div className="w-full relative" style={{ height: 'clamp(120px,18vw,260px)', overflowX: 'clip', flexShrink: 0 }}>
              <TechText
                text="SPIKEY" color="#F5F0E1" accentColor="#FF6B1A"
                reveal="letter" selection={true} labels={true} specks={15}
                clickKick={true} draggable={true} bounce={0.4} sweep={true}
                fontSize={150} fontWeight={700} align="center" softness={0.7}
                reach={200} speed={1} strokeWidth={1.5} lineStyle="dashed"
                dashLength={4} dashGap={2} intro="none" guides={false}
              />
            </div>

            {/* Segmented orange LOADING bar — centred under SPIKEY */}
            <div className="flex flex-col items-center">
              <button
                onClick={recharge}
                title="Click to recharge"
                style={{ cursor:'pointer', background:'none', border:'none', padding:0, textAlign:'center' }}
                className="group hover:scale-105 transition-transform duration-200"
              >
                <PixelBar n={bars}/>
                <div
                  style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.22em', marginTop:7, color:boost?'#FF8533':'#8A95A8', transition:'color .3s', textShadow:boost?'0 0 8px rgba(255,107,26,.55)':'none' }}
                  className="group-hover:text-[#FF8533] transition-colors"
                >
                  {boost ? 'READY 100%' : bars >= 9 ? 'BOOSTING!' : 'LOADING...'}
                </div>
              </button>
            </div>

          </div>{/* end right column */}
        </div>{/* end split layout */}

      </section>
    </>
  );
}
