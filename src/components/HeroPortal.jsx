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
   ORBITAL TOOL BADGES
   – Elliptical orbital ring rendered in SVG
   – 7 tool badges orbit via requestAnimationFrame
   – Counter-rotation keeps each badge upright
   – Hover highlights with orange→cobalt glow + tooltip
   – Sequential spotlight auto-cycles, pauses on hover
═══════════════════════════════════════════════════════ */

/* Inline SVG icons — exact brand colours from attached PNGs */
function ToolIcon({ name, active }) {
  const dim = 26;
  const icons = {
    'Photoshop': (
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="8" fill="#001e36"/>
        <text x="4" y="27" fontFamily="'Space Grotesk',sans-serif" fontWeight="900" fontSize="17" fontStyle="italic" fill={active ? '#31A8FF' : '#5B9FC4'} letterSpacing="-1">Ps</text>
      </svg>
    ),
    'Illustrator': (
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="8" fill="#1a0a00"/>
        <text x="4" y="27" fontFamily="'Space Grotesk',sans-serif" fontWeight="900" fontSize="17" fontStyle="italic" fill={active ? '#FF9A00' : '#C07020'} letterSpacing="-1">Ai</text>
      </svg>
    ),
    'After Effects': (
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="8" fill="#0d0025"/>
        <text x="2" y="27" fontFamily="'Space Grotesk',sans-serif" fontWeight="900" fontSize="17" fontStyle="italic" fill={active ? '#9999FF' : '#6666CC'} letterSpacing="-1">Ae</text>
      </svg>
    ),
    'Premiere Pro': (
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="8" fill="#0d0025"/>
        <text x="3" y="27" fontFamily="'Space Grotesk',sans-serif" fontWeight="900" fontSize="17" fontStyle="italic" fill={active ? '#9999FF' : '#6666CC'} letterSpacing="-1">Pr</text>
      </svg>
    ),
    'Lightroom': (
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="8" fill="#001a28"/>
        <text x="4" y="27" fontFamily="'Space Grotesk',sans-serif" fontWeight="900" fontSize="17" fontStyle="italic" fill={active ? '#4FCCFF' : '#3090BB'} letterSpacing="-1">Lr</text>
      </svg>
    ),
    'CorelDRAW': (
      /* Green hot-air balloon — from attached PNG */
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="18" fill={active ? '#44CC44' : '#2A7A2A'}/>
        <ellipse cx="18" cy="14" rx="8" ry="10" fill="none" stroke="white" strokeWidth="2"/>
        <line x1="13" y1="4" x2="11" y2="24" stroke="white" strokeWidth="1.2" opacity=".7"/>
        <line x1="18" y1="4" x2="18" y2="24" stroke="white" strokeWidth="1.2" opacity=".7"/>
        <line x1="23" y1="4" x2="25" y2="24" stroke="white" strokeWidth="1.2" opacity=".7"/>
        <rect x="15" y="24" width="6" height="4" rx="1" fill="white" opacity=".9"/>
      </svg>
    ),
    'DaVinci Resolve': (
      /* Colour aperture — from attached PNG */
      <svg width={dim} height={dim} viewBox="0 0 36 36" fill="none">
        <rect width="36" height="36" rx="9" fill={active ? '#1a1a2e' : '#131320'}
          stroke={active ? '#AA66FF' : 'transparent'} strokeWidth="2"/>
        <circle cx="18" cy="13" r="5" fill={active ? '#5DD8F5' : '#3A9BB5'}/>
        <circle cx="13" cy="22" r="5" fill={active ? '#A8E060' : '#6A9A30'}/>
        <circle cx="23" cy="22" r="5" fill={active ? '#F07070' : '#B04040'}/>
        <circle cx="18" cy="18" r="3" fill={active ? '#2a2a3e' : '#1a1a2e'}/>
      </svg>
    ),
  };
  return icons[name] || null;
}

/* Ellipse parametric point: angle in radians → {x, y} */
function ellipsePoint(cx, cy, rx, ry, angle) {
  return { x: cx + rx * Math.cos(angle), y: cy + ry * Math.sin(angle) };
}

const TOOLS = [
  { name:'Photoshop',      startAngle: 0 },
  { name:'After Effects',  startAngle: (2 * Math.PI) / 7 },
  { name:'Premiere Pro',   startAngle: (2 * Math.PI * 2) / 7 },
  { name:'DaVinci Resolve',startAngle: (2 * Math.PI * 3) / 7 },
  { name:'CorelDRAW',      startAngle: (2 * Math.PI * 4) / 7 },
  { name:'Lightroom',      startAngle: (2 * Math.PI * 5) / 7 },
  { name:'Illustrator',    startAngle: (2 * Math.PI * 6) / 7 },
];

function OrbitalRing() {
  const svgRef      = useRef(null);
  const rafRef      = useRef(null);
  const angleRef    = useRef(0);         /* master orbit angle offset */
  const pausedRef   = useRef(false);
  const [hovered,  setHovered]  = useState(null);   /* name string | null */
  const [spotlight, setSpotlight] = useState(0);    /* index 0-6, auto-cycles */
  const badgeRefs   = useRef([]);

  /* SVG viewport constants */
  const W = 480, H = 480;
  const CX = W / 2, CY = H / 2;
  const RX = 196, RY = 168;   /* generous outer ellipse — no badge over face */
  const BADGE = 44;            /* badge box size px */
  const SPEED = 0.00028;       /* radians per ms */

  /* Auto spotlight cycle every 1.8 s when not hovered */
  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) setSpotlight(s => (s + 1) % TOOLS.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  /* rAF orbit loop */
  useEffect(() => {
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last; last = now;
      if (!pausedRef.current) angleRef.current += SPEED * dt;
      /* position each badge foreignObject */
      TOOLS.forEach((t, i) => {
        const angle = angleRef.current + t.startAngle;
        const { x, y } = ellipsePoint(CX, CY, RX, RY, angle);
        const el = badgeRefs.current[i];
        if (el) {
          el.setAttribute('x', String(x - BADGE / 2));
          el.setAttribute('y', String(y - BADGE / 2));
        }
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const activeIndex = hovered !== null
    ? TOOLS.findIndex(t => t.name === hovered)
    : spotlight;

  return (
    <div style={{ position:'relative', width:'clamp(300px,42vw,480px)', height:'clamp(300px,42vw,480px)', flexShrink:0 }}>

      {/* ── Portrait — z:20, centered ── */}
      <img
        src="/assets/spikey-color-portrait.png"
        alt="Spikey Portrait"
        style={{
          position:'absolute',
          bottom:0, left:'50%', transform:'translateX(-50%)',
          width:'64%', height:'92%',
          objectFit:'contain', objectPosition:'bottom center',
          zIndex:20,
          pointerEvents:'none', userSelect:'none',
          filter:'drop-shadow(0 12px 28px rgba(0,0,0,.7))',
        }}
        draggable={false}
        onError={e => { e.currentTarget.src='/spikey-portrait.png'; }}
      />

      {/* ── Orbital SVG layer — z:10 (ring) and z:30 (badges) ── */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        style={{ position:'absolute', inset:0, width:'100%', height:'100%', overflow:'visible' }}
        aria-label="Orbiting creative tools"
      >
        {/* Orbital ring */}
        <ellipse
          cx={CX} cy={CY} rx={RX} ry={RY}
          fill="none"
          stroke="rgba(245,240,225,0.14)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
        />

        {/* Orbital tick marks */}
        {TOOLS.map((t, i) => {
          const a = (2 * Math.PI * i) / TOOLS.length;
          const p = ellipsePoint(CX, CY, RX, RY, a);
          return <circle key={i} cx={p.x} cy={p.y} r="2" fill="rgba(245,240,225,0.18)"/>;
        })}

        {/* Badge foreignObjects — positioned by rAF */}
        {TOOLS.map((t, i) => {
          const isActive = i === activeIndex;
          return (
            <foreignObject
              key={t.name}
              ref={el => { badgeRefs.current[i] = el; }}
              width={BADGE} height={isActive ? BADGE + 22 : BADGE}
              style={{ overflow:'visible', cursor:'pointer', zIndex:30 }}
              onMouseEnter={() => { pausedRef.current = true;  setHovered(t.name); }}
              onMouseLeave={() => { pausedRef.current = false; setHovered(null);   }}
            >
              <div
                style={{
                  width: BADGE, height: BADGE,
                  borderRadius: 11,
                  background: isActive
                    ? 'rgba(28,32,46,0.98)'
                    : 'rgba(28,32,46,0.82)',
                  border: isActive
                    ? '1.5px solid #FF6B1A'
                    : '1px solid rgba(255,255,255,0.1)',
                  boxShadow: isActive
                    ? '0 0 0 3px rgba(255,107,26,.22), 0 0 18px rgba(255,107,26,.55), 0 0 32px rgba(41,98,255,.3)'
                    : '0 4px 14px rgba(0,0,0,.55)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'border-color .25s, box-shadow .25s',
                  backdropFilter:'blur(8px)',
                  overflow:'visible',
                }}
              >
                <ToolIcon name={t.name} active={isActive}/>
              </div>
              {/* Tooltip */}
              {isActive && (
                <div style={{
                  marginTop: 5,
                  background: 'rgba(8,10,18,.97)',
                  border: '1px solid rgba(255,107,26,.4)',
                  borderRadius: 999,
                  padding: '3px 10px',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontWeight: 700,
                  fontSize: '.6rem',
                  letterSpacing: '.06em',
                  color: '#FF6B1A',
                  whiteSpace: 'nowrap',
                  textAlign: 'center',
                  boxShadow: '0 0 10px rgba(255,107,26,.3)',
                }}>
                  {t.name}
                </div>
              )}
            </foreignObject>
          );
        })}
      </svg>

      {/* Ambient orange glow */}
      <div aria-hidden="true" style={{
        position:'absolute', inset:0,
        background:'radial-gradient(ellipse 60% 60% at 50% 55%, rgba(255,107,26,.09) 0%, transparent 70%)',
        zIndex:0, pointerEvents:'none',
      }}/>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PORTRAIT FRAME — wraps OrbitalRing, keeps slant
═══════════════════════════════════════════════════════ */
function PortraitFrame() {
  return (
    <div style={{
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: 'rotate(-8deg)',
      overflow: 'visible',
    }}>
      <OrbitalRing />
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
