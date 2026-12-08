import React, { useState, useRef, useEffect, useCallback } from 'react';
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
   LOGO ORBIT — React Bits LogoLoop orbit layout clone
   ─────────────────────────────────────────────────────
   Mechanics (from reactbits.dev/animations/logo-loop):
   • Items placed on a circular orbit using parametric
     sin/cos with perspective depth projection.
   • Depth makes back-items smaller + dimmer (z-depth).
   • Continuous rAF scroll, pauses on hover.
   • Counter-rotation keeps every badge upright.
   • Muted (greyscale + dim) by default; hovered/active
     item jumps to full colour + orange glow border.
   • Tooltip appears below the active badge.
═══════════════════════════════════════════════════════ */

const ORBIT_LOGOS = [
  { slug:'lightroom',     name:'Lightroom',      color:'#4FC3F7' },
  { slug:'after-effects', name:'After Effects',  color:'#9999FF' },
  { slug:'photoshop',     name:'Photoshop',      color:'#31A8FF' },
  { slug:'react',         name:'React',          color:'#61DAFB' },
  { slug:'docker',        name:'Docker',         color:'#2496ED' },
  { slug:'premiere-pro',  name:'Premiere Pro',   color:'#9999FF' },
  { slug:'illustrator',   name:'Illustrator',    color:'#FF9A00' },
  { slug:'coreldraw',     name:'CorelDRAW',      color:'#5BBD2B' },
  { slug:'davinci-resolve',name:'DaVinci',       color:'#5DD8F5' },
  { slug:'github',        name:'GitHub',         color:'#F5F0E1' },
  { slug:'behance',       name:'Behance',        color:'#1769FF' },
];

function LogoOrbit({ radius = 170, speed = 0.6, badgeSize = 48, zBack = 8, zFront = 30 }) {
  const rafRef    = useRef(null);
  const angleRef  = useRef(0);       /* degrees, master scroll */
  const pausedRef = useRef(false);
  const [active, setActive] = useState(null);  /* slug string | null */

  /* Perspective depth — matches React Bits orbit formula */
  const DEPTH = radius * 5;
  /* Tilt angle of the orbit plane (radians) — slight forward tilt */
  const ALPHA = 0.38;

  /* Project a 3D point on the orbit circle to 2D screen coords */
  const project = useCallback((angleDeg) => {
    const a = (angleDeg * Math.PI) / 180;
    const x3 = radius * Math.sin(a);
    const y3 = -radius * Math.sin(ALPHA) * Math.cos(a);
    const z3 = radius * Math.cos(ALPHA) * Math.cos(a);
    const pf = DEPTH / (DEPTH - z3);
    return { x: x3 * pf, y: y3 * pf, pf, z: z3 };
  }, [radius]);

  /* rAF loop */
  useEffect(() => {
    const DEG_PER_MS = speed * 0.018;   /* ~full orbit in ~20s at speed=1 */
    let last = performance.now();
    const tick = (now) => {
      if (!pausedRef.current) {
        angleRef.current = (angleRef.current + DEG_PER_MS * (now - last)) % 360;
      }
      last = now;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  /* Throttled re-render at 60fps */
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 16);
    return () => clearInterval(id);
  }, []);

  const N = ORBIT_LOGOS.length;
  const badges = ORBIT_LOGOS.map((logo, i) => {
    const angleDeg = angleRef.current + (i * 360) / N;
    const { x, y, pf, z } = project(angleDeg);
    /* depth cues: items behind the portrait are dimmer + smaller */
    const isFront = z < 0;
    const scale = pf * 0.78 + 0.22;
    const opacity = isFront ? 1 : 0.42;
    const zIndex = isFront ? zFront : zBack;
    const isActive = active === logo.slug;
    return { ...logo, x, y, scale, opacity, zIndex, isActive, isFront };
  });

  /* Sort: back items first so front items render on top */
  const sorted = [...badges].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {sorted.map(b => {
        const sz = Math.round(badgeSize * b.scale);
        const lit = b.isActive;
        return (
          <div
            key={b.slug}
            onMouseEnter={() => { pausedRef.current = true;  setActive(b.slug); }}
            onMouseLeave={() => { pausedRef.current = false; setActive(null);   }}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: sz,
              height: sz,
              transform: `translate(calc(${b.x}px - 50%), calc(${b.y}px - 50%))`,
              zIndex: b.zIndex,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 5,
              transition: 'transform .08s linear',
            }}
          >
            {/* Box-less icon — transparent, no border, no background */}
            <div style={{
              width: sz, height: sz,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: b.opacity,
              filter: lit
                ? 'none'
                : b.isFront
                ? 'none'
                : 'grayscale(0.6) brightness(0.7)',
              transition: 'opacity .3s, filter .3s',
              transform: lit ? 'scale(1.18)' : 'scale(1)',
              transitionProperty: 'opacity, filter, transform',
              transitionDuration: '.3s, .3s, .2s',
            }}>
              <img
                src={`/logos/${b.slug}.svg`}
                alt={b.name}
                width={sz} height={sz}
                style={{
                  display: 'block', userSelect: 'none', pointerEvents: 'none',
                  objectFit: 'contain',
                  background: 'transparent', border: 'none', padding: 0,
                  filter: lit
                    ? `drop-shadow(0 0 10px ${b.color}cc) drop-shadow(0 0 22px ${b.color}66)`
                    : 'drop-shadow(0 2px 8px rgba(0,0,0,.55))',
                  transition: 'filter .3s',
                }}
                onError={e => {
                  if (!e.currentTarget.src.endsWith('.png'))
                    e.currentTarget.src = `/logos/${b.slug}.png`;
                  else e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            {/* Tooltip — only when active */}
            {lit && (
              <div style={{
                background: 'rgba(8,10,18,.97)',
                border: `1px solid ${b.color}66`,
                borderRadius: 999, padding: '3px 10px',
                fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 700, fontSize: '.58rem',
                letterSpacing: '.06em', color: b.color,
                whiteSpace: 'nowrap',
                boxShadow: `0 0 10px ${b.color}44`,
                pointerEvents: 'none',
              }}>
                {b.name}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
/* ═══════════════════════════════════════════════════════
   PORTRAIT FRAME — glassy flip card + z-split orbit
   z:5  glassy card   z:8  orbit back   z:20 portrait   z:30 orbit front
═══════════════════════════════════════════════════════ */
function PortraitFrame() {
  const [flipped, setFlipped] = useState(false);
  const STAGE = 460;
  const toggle = () => setFlipped(f => !f);
  const onKey  = e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();} };

  return (
    <div style={{ position:'relative', width:STAGE, height:STAGE, flexShrink:0, overflow:'visible' }}>

      {/* ambient glows */}
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', top:-24, left:-24,
        width:220, height:220, borderRadius:'50%', background:'rgba(255,107,26,.18)', filter:'blur(60px)', zIndex:0 }}/>
      <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', bottom:-24, right:-16,
        width:220, height:220, borderRadius:'50%', background:'rgba(41,98,255,.18)', filter:'blur(60px)', zIndex:0 }}/>

      {/* ── z:5 — Glassy flip card (behind orbit back-half and portrait) ── */}
      <div role="button" tabIndex={0}
        aria-label={flipped ? 'Flip back to portrait' : 'Flip to About Me'}
        onClick={toggle} onKeyDown={onKey}
        style={{ position:'absolute', top:'8%', left:'14%', width:'72%', height:'82%',
                 perspective:'1200px', zIndex:5, transform:'rotate(-5deg)',
                 cursor:'pointer', outline:'none' }}>
        {/* orange→cobalt rim glow */}
        <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute',
          inset:'-2px', borderRadius:30,
          background:'linear-gradient(135deg,rgba(255,107,26,.8) 0%,rgba(245,240,225,.15) 50%,rgba(41,98,255,.8) 100%)',
          filter:'blur(1px)', opacity:.88 }}/>
        <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute',
          inset:'-10px', borderRadius:34,
          background:'linear-gradient(135deg,rgba(255,107,26,.2) 0%,transparent 50%,rgba(41,98,255,.2) 100%)',
          filter:'blur(18px)' }}/>
        {/* preserve-3d */}
        <div style={{ position:'relative', width:'100%', height:'100%',
                      transformStyle:'preserve-3d',
                      transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      transition:'transform .7s cubic-bezier(.4,0,.2,1)' }}>
          {/* FRONT — glassy dark card */}
          <div style={{ position:'absolute', inset:0,
                        backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                        borderRadius:28, overflow:'visible',
                        background:'rgba(20,23,32,.72)',
                        backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
                        border:'1px solid rgba(245,240,225,.14)',
                        boxShadow:'0 24px 60px rgba(0,0,0,.65), inset 0 1px 1px rgba(245,240,225,.12)' }}>
            <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:0, borderRadius:28,
              background:'linear-gradient(135deg,rgba(41,98,255,.07) 0%,transparent 50%,rgba(255,107,26,.10) 100%)' }}/>
            {/* flip hint */}
            <div style={{ position:'absolute', bottom:14, left:'50%', transform:'translateX(-50%)',
                          zIndex:2, pointerEvents:'none',
                          display:'inline-flex', alignItems:'center', gap:5,
                          padding:'4px 12px', borderRadius:999,
                          background:'rgba(20,23,32,.85)', backdropFilter:'blur(8px)',
                          border:'1px solid rgba(245,240,225,.2)',
                          color:'#F5F0E1', fontSize:'11px', fontWeight:500,
                          letterSpacing:'.06em', whiteSpace:'nowrap',
                          fontFamily:"'Space Grotesk',sans-serif" }}>
              <span style={{ color:'#FF6B1A' }}>↻</span> Flip for About Me
            </div>
          </div>
          {/* BACK — About Me */}
          <div style={{ position:'absolute', inset:0,
                        backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                        transform:'rotateY(180deg)', borderRadius:28, overflow:'hidden',
                        background:'rgba(14,17,27,.92)',
                        backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
                        border:'1px solid rgba(245,240,225,.18)',
                        boxShadow:'0 24px 60px rgba(0,0,0,.7)',
                        padding:'clamp(18px,3vw,24px)',
                        display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
            <div aria-hidden="true" style={{ pointerEvents:'none', position:'absolute', inset:0,
              background:'linear-gradient(135deg,rgba(255,107,26,.10) 0%,transparent 50%,rgba(41,98,255,.12) 100%)' }}/>
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ height:3, background:'linear-gradient(90deg,#FF6B1A,#2962FF)', borderRadius:2, marginBottom:14 }}/>
              <span style={{ display:'inline-flex', alignItems:'center', gap:4, padding:'4px 12px',
                             borderRadius:999, background:'#FF6B1A', color:'#141720',
                             fontSize:'11px', fontWeight:800, letterSpacing:'.1em', textTransform:'uppercase' }}>✦ About Me</span>
              <div style={{ marginTop:12, fontFamily:"'Space Grotesk',sans-serif", fontWeight:900,
                            fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:'#F5F0E1',
                            letterSpacing:'-.02em', lineHeight:1.1 }}>Siva Nthan</div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.62rem',
                            letterSpacing:'.12em', textTransform:'uppercase', color:'#FF6B1A', marginTop:4 }}>
                Designer · Editor · Creator
              </div>
            </div>
            <p style={{ position:'relative', zIndex:1, fontFamily:"'Space Grotesk',sans-serif",
                        fontWeight:400, fontSize:'.72rem', lineHeight:1.65,
                        color:'rgba(245,240,225,.78)', flex:1, margin:'12px 0' }}>
              Building bold digital interfaces, clean motion edits, and visual systems from Chennai with a focus on speed and craft.
            </p>
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginBottom:10 }}>
                {['UI Design','Video Editing','Motion Graphics','3D Art','Branding'].map(s=>(
                  <span key={s} style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:600,
                                         fontSize:'.6rem', letterSpacing:'.05em',
                                         background:'rgba(255,255,255,.07)',
                                         border:'1px solid rgba(255,255,255,.12)',
                                         borderRadius:999, padding:'3px 9px',
                                         color:'rgba(245,240,225,.82)' }}>{s}</span>
                ))}
              </div>
              <div style={{ textAlign:'center', fontFamily:"'Space Grotesk',sans-serif",
                            fontWeight:600, fontSize:'.55rem', letterSpacing:'.1em',
                            color:'rgba(245,240,225,.38)' }}>
                <span style={{ color:'#2962FF' }}>↺</span> Click to flip back
              </div>
              <div style={{ height:3, background:'linear-gradient(90deg,#2962FF,#FF6B1A)', borderRadius:2, marginTop:10 }}/>
            </div>
          </div>
        </div>
      </div>

      {/* ── z:20 — Portrait (bleeds above card, fades out when flipped) ── */}
      <img src="/assets/spikey-color-portrait.png" alt="Spikey Portrait" draggable={false}
        style={{ position:'absolute', bottom:'1%', left:'50%', transform:'translateX(-50%)',
                 width:'64%', height:'96%',
                 objectFit:'contain', objectPosition:'bottom center',
                 zIndex:20, pointerEvents:'none', userSelect:'none',
                 filter:'drop-shadow(0 8px 24px rgba(0,0,0,.55))',
                 opacity: flipped ? 0 : 1, transition:'opacity .35s ease' }}
        onError={e=>{ e.currentTarget.src='/spikey-portrait.png'; }}
      />

      {/* ── Orbit — z:8 back-half, z:30 front-half (via zBack/zFront props) ── */}
      <div style={{ position:'absolute', inset:0, overflow:'visible' }}>
        <LogoOrbit radius={188} speed={0.55} badgeSize={48} zBack={8} zFront={30} />
      </div>

      {/* ambient orange glow */}
      <div aria-hidden="true" style={{ position:'absolute', inset:0, zIndex:0, pointerEvents:'none',
        background:'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(255,107,26,.07) 0%, transparent 70%)' }}/>
    </div>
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
            <PortraitFrame />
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
