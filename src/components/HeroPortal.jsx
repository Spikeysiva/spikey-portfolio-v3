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
   ORBITAL PORTRAIT + FLIP CARD
   ─────────────────────────────────────────────────────
   Layering (outer → inner):
     z:5  — orbit ring SVG + orbiting badges (behind card)
     z:20 — 3D flip card container (above orbit)
     z:30 — badges that have positive depth (front half)
             pass in front of the card via z-index only on
             the stage's flat stacking context

   Flip: CSS preserve-3d, 0.7s cubic spring, click/Enter.
   Front: frosted-glass + portrait + "Flip for About Me" pill.
   Back:  frosted-glass About Me panel.
═══════════════════════════════════════════════════════ */

const ORBIT_TOOLS = [
  { slug:'premiere-pro',   name:'Premiere Pro',    color:'#FF6B1A', size:56 },
  { slug:'illustrator',    name:'Illustrator',     color:'#FF9A00', size:46 },
  { slug:'coreldraw',      name:'CorelDRAW',       color:'#5BBD2B', size:40 },
  { slug:'davinci-resolve',name:'DaVinci Resolve', color:'#5DD8F5', size:40 },
  { slug:'github',         name:'GitHub',          color:'#F5F0E1', size:38 },
  { slug:'docker',         name:'Docker',          color:'#2496ED', size:36 },
  { slug:'blender',        name:'Blender',         color:'#E87D0D', size:36 },
  { slug:'react',          name:'React',           color:'#61DAFB', size:40 },
  { slug:'photoshop',      name:'Photoshop',       color:'#31A8FF', size:46 },
  { slug:'after-effects',  name:'After Effects',   color:'#9999FF', size:46 },
  { slug:'lightroom',      name:'Lightroom',       color:'#4FC3F7', size:52 },
];

const SW=500, SH=540, CX=SW/2, CY=SH/2+20, RX=210, RY=155;
const TILT = -22*(Math.PI/180);

function orbitPoint(t){
  const a=t*2*Math.PI;
  const ex=RX*Math.cos(a), ey=RY*Math.sin(a);
  return {
    x: CX+ex*Math.cos(TILT)-ey*Math.sin(TILT),
    y: CY+ex*Math.sin(TILT)+ey*Math.cos(TILT),
    depth: Math.sin(a),
  };
}

function buildOrbitPath(){
  const pts=[];
  for(let i=0;i<=64;i++){
    const {x,y}=orbitPoint(i/64);
    pts.push(`${i===0?'M':'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ')+'Z';
}
const ORBIT_PATH = buildOrbitPath();

/* ── Orbiting badge chip ── */
function OrbitBadge({ slug, name, color, finalSize, isActive, isFront, opacity,
                      onEnter, onLeave }){
  return (
    <div
      style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4,
               cursor:'pointer' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div style={{
        width:finalSize, height:finalSize,
        borderRadius:Math.round(finalSize*0.22),
        background: isActive ? 'rgba(20,24,40,0.98)' : 'rgba(20,24,40,0.84)',
        border: isActive ? `2px solid ${color}` : '1px solid rgba(255,255,255,0.09)',
        boxShadow: isActive
          ? `0 0 0 3px ${color}30,0 0 22px ${color}88,0 0 44px rgba(41,98,255,.25)`
          : '0 4px 16px rgba(0,0,0,.55)',
        display:'flex', alignItems:'center', justifyContent:'center',
        backdropFilter:'blur(10px)',
        opacity,
        filter: isActive ? 'none' : isFront ? 'none' : 'grayscale(.65) brightness(.65)',
        transition:'border-color .25s,box-shadow .25s,filter .3s',
      }}>
        <img
          src={`/logos/${slug}.svg`} alt={name}
          width={Math.round(finalSize*0.60)} height={Math.round(finalSize*0.60)}
          style={{ display:'block', userSelect:'none', pointerEvents:'none',
                   filter: isActive||isFront ? 'none' : 'grayscale(.5) brightness(.7)',
                   transition:'filter .3s' }}
          onError={e=>{
            if(!e.currentTarget.src.endsWith('.png'))
              e.currentTarget.src=`/logos/${slug}.png`;
            else e.currentTarget.style.display='none';
          }}
        />
      </div>
      {isActive&&(
        <div style={{
          background:'rgba(8,10,18,.97)',
          border:`1px solid ${color}55`,
          borderRadius:999, padding:'3px 10px',
          fontFamily:"'Space Grotesk',sans-serif",
          fontWeight:700, fontSize:'.58rem', letterSpacing:'.06em',
          color, whiteSpace:'nowrap',
          boxShadow:`0 0 10px ${color}44`,
          pointerEvents:'none',
        }}>{name}</div>
      )}
    </div>
  );
}

/* ── The whole orbital portrait stage ── */
function OrbitalPortrait(){
  const rafRef    = useRef(null);
  const tRef      = useRef(0);
  const pausedRef = useRef(false);
  const [hovered, setHovered] = useState(null);
  const [autoIdx, setAutoIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [,rerender] = useState(0);

  const N=ORBIT_TOOLS.length;
  const SPEED=1/(28*60);

  /* auto-spotlight every 2s — pauses while flipped */
  useEffect(()=>{
    const id=setInterval(()=>{
      if(!pausedRef.current&&!flipped) setAutoIdx(i=>(i+1)%N);
    },2000);
    return ()=>clearInterval(id);
  },[flipped]);

  /* rAF orbit scroll — pauses while flipped */
  useEffect(()=>{
    const tick=()=>{
      if(!pausedRef.current&&!flipped)
        tRef.current=(tRef.current+SPEED+1)%1;
      rerender(x=>x+1);
      rafRef.current=requestAnimationFrame(tick);
    };
    rafRef.current=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(rafRef.current);
  },[flipped]);

  /* flip handler */
  const handleFlip=(e)=>{
    e.stopPropagation();
    setFlipped(f=>!f);
    pausedRef.current=false;
    setHovered(null);
  };
  const handleKeyDown=(e)=>{
    if(e.key==='Enter'||e.key===' ') handleFlip(e);
  };

  /* compute badge positions */
  const badges=ORBIT_TOOLS.map((tool,i)=>{
    const t=(tRef.current+i/N+1)%1;
    const {x,y,depth}=orbitPoint(t);
    const isFront=depth>0;
    const pScale=0.68+0.32*(depth*0.5+0.5);
    const opacity=isFront?1:0.38+0.3*(depth+1)/2;
    /* front badges get z:30 (above card z:20), back badges z:5 (behind) */
    const zIndex=isFront?30:5;
    const isActive=hovered===tool.slug||(!hovered&&autoIdx===i);
    const baseSize=Math.round(tool.size*pScale);
    const finalSize=isActive?Math.round(baseSize*1.12):baseSize;
    return {...tool,x,y,depth,isFront,pScale,opacity,zIndex,isActive,finalSize};
  });
  const sorted=[...badges].sort((a,b)=>a.zIndex-b.zIndex);

  /* ── CARD dimensions ── */
  const CW=240, CH=320;   /* px, logical */

  return (
    <div style={{position:'relative',width:SW,height:SH,flexShrink:0,overflow:'visible'}}>

      {/* ── Orbit path ring (z:5, behind card) ── */}
      <svg
        viewBox={`0 0 ${SW} ${SH}`}
        style={{position:'absolute',inset:0,width:'100%',height:'100%',
                overflow:'visible',zIndex:5,pointerEvents:'none'}}
        aria-hidden="true"
      >
        <path d={ORBIT_PATH} fill="none"
              stroke="rgba(245,240,225,0.14)" strokeWidth="1.4"
              strokeDasharray="4 9"/>
        {ORBIT_TOOLS.map((_,i)=>{
          const {x,y}=orbitPoint(i/N);
          return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)}
                         r="2" fill="rgba(245,240,225,0.18)"/>;
        })}
      </svg>

      {/* ── Back-half badge chips (z:5, rendered behind card) ── */}
      {sorted.filter(b=>!b.isFront).map(b=>(
        <div key={b.slug+'_back'}
          style={{position:'absolute',left:b.x,top:b.y,
                  transform:'translate(-50%,-50%)',zIndex:5}}>
          <OrbitBadge {...b}
            onEnter={()=>{pausedRef.current=true; setHovered(b.slug);}}
            onLeave={()=>{pausedRef.current=false; setHovered(null);}}
          />
        </div>
      ))}

      {/* ── 3D Flip card (z:20, above orbit) ── */}
      <div
        style={{
          position:'absolute',
          left:CX-CW/2, top:CY-SH*0.46,
          width:CW, height:CH,
          perspective:'1200px',
          zIndex:20,
          transform:'rotate(-4deg)',
          cursor:'pointer',
        }}
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={flipped?'Flip back to portrait':'Flip to About Me'}
      >
        {/* Inner preserve-3d container */}
        <div style={{
          position:'relative', width:'100%', height:'100%',
          transformStyle:'preserve-3d',
          transform: flipped?'rotateY(180deg)':'rotateY(0deg)',
          transition:'transform .7s cubic-bezier(.4,0,.2,1)',
        }}>

          {/* ── FRONT FACE — frosted glass + portrait ── */}
          <div style={{
            position:'absolute', inset:0,
            backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
            borderRadius:28,
            background:'rgba(28,33,48,0.65)',
            backdropFilter:'blur(18px)', WebkitBackdropFilter:'blur(18px)',
            border:'1px solid rgba(245,240,225,0.15)',
            boxShadow:
              '0 0 0 1px rgba(255,107,26,.12) inset,'+
              '0 0 32px rgba(255,107,26,.10),'+
              '0 24px 56px rgba(0,0,0,.70)',
            overflow:'visible',
          }}>
            {/* Portrait — bleeds above card top */}
            <img
              src="/assets/spikey-color-portrait.png"
              alt="Spikey Portrait"
              style={{
                position:'absolute', bottom:'-2%', left:'50%',
                transform:'translateX(-50%)',
                width:'108%', height:'112%',
                objectFit:'contain', objectPosition:'bottom center',
                pointerEvents:'none', userSelect:'none',
                filter:'drop-shadow(0 8px 24px rgba(0,0,0,.55))',
                zIndex:1,
              }}
              draggable={false}
              onError={e=>{e.currentTarget.src='/spikey-portrait.png';}}
            />
            {/* Flip hint pill */}
            <div style={{
              position:'absolute', bottom:10, left:'50%',
              transform:'translateX(-50%)',
              background:'rgba(8,10,18,.85)',
              border:'1px solid rgba(245,240,225,.18)',
              borderRadius:999, padding:'4px 12px',
              fontFamily:"'Space Grotesk',sans-serif",
              fontWeight:600, fontSize:'.55rem', letterSpacing:'.1em',
              color:'rgba(245,240,225,.65)',
              whiteSpace:'nowrap', zIndex:5, pointerEvents:'none',
            }}>↺ Flip for About Me</div>
          </div>

          {/* ── BACK FACE — About Me ── */}
          <div style={{
            position:'absolute', inset:0,
            backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
            transform:'rotateY(180deg)',
            borderRadius:28,
            background:'rgba(20,23,32,0.88)',
            backdropFilter:'blur(18px)', WebkitBackdropFilter:'blur(18px)',
            border:'1px solid rgba(245,240,225,0.15)',
            boxShadow:'0 0 0 1px rgba(41,98,255,.12) inset,0 24px 56px rgba(0,0,0,.7)',
            padding:'24px 20px 20px',
            display:'flex', flexDirection:'column', gap:12,
            overflow:'hidden',
          }}>
            {/* Top accent bar */}
            <div style={{height:3,background:'linear-gradient(90deg,#FF6B1A,#2962FF)',
                         borderRadius:2,marginBottom:4}}/>

            {/* "ABOUT ME" pill badge */}
            <div style={{alignSelf:'flex-start'}}>
              <span style={{
                background:'#FF6B1A', color:'#080A12',
                borderRadius:999, padding:'4px 12px',
                fontFamily:"'Space Grotesk',sans-serif",
                fontWeight:800, fontSize:'.62rem', letterSpacing:'.1em',
              }}>ABOUT ME</span>
            </div>

            {/* Name + title */}
            <div>
              <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:900,
                           fontSize:'1.15rem',color:'#F5F0E1',lineHeight:1.1,
                           marginBottom:3}}>
                Spikey
              </div>
              <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,
                           fontSize:'.65rem',letterSpacing:'.1em',
                           textTransform:'uppercase',color:'#FF6B1A'}}>
                Designer · Editor · Creator
              </div>
            </div>

            {/* Bio */}
            <p style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:400,
                       fontSize:'.72rem',lineHeight:1.65,
                       color:'rgba(245,240,225,.72)',margin:0,flex:1}}>
              I craft visual identities, motion graphics, and immersive digital
              experiences. Based in Chennai — working with brands worldwide.
            </p>

            {/* Skill tags */}
            <div style={{display:'flex',flexWrap:'wrap',gap:5}}>
              {['UI Design','Video Editing','Motion Graphics','3D Art','Branding'].map(tag=>(
                <span key={tag} style={{
                  fontFamily:"'Space Grotesk',sans-serif",
                  fontWeight:600, fontSize:'.6rem', letterSpacing:'.05em',
                  background:'rgba(255,255,255,.07)',
                  border:'1px solid rgba(255,255,255,.12)',
                  borderRadius:999, padding:'3px 9px', color:'rgba(245,240,225,.8)',
                }}>{tag}</span>
              ))}
            </div>

            {/* Flip back cue */}
            <div style={{
              textAlign:'center', fontFamily:"'Space Grotesk',sans-serif",
              fontWeight:600, fontSize:'.55rem', letterSpacing:'.1em',
              color:'rgba(245,240,225,.4)', marginTop:4,
            }}>↺ Click to flip back</div>
          </div>

        </div>{/* end preserve-3d inner */}
      </div>{/* end flip card */}

      {/* ── Front-half badge chips (z:30, above card) ── */}
      {sorted.filter(b=>b.isFront).map(b=>(
        <div key={b.slug+'_front'}
          style={{position:'absolute',left:b.x,top:b.y,
                  transform:'translate(-50%,-50%)',zIndex:30}}>
          <OrbitBadge {...b}
            onEnter={()=>{pausedRef.current=true; setHovered(b.slug);}}
            onLeave={()=>{pausedRef.current=false; setHovered(null);}}
          />
        </div>
      ))}

      {/* Ambient orange glow */}
      <div aria-hidden="true" style={{
        position:'absolute', inset:0,
        background:'radial-gradient(ellipse 55% 55% at 50% 52%,rgba(255,107,26,.07) 0%,transparent 70%)',
        zIndex:0, pointerEvents:'none',
      }}/>
    </div>
  );
}

function PortraitFrame(){
  return (
    <div style={{position:'relative',display:'inline-flex',
                 alignItems:'center',justifyContent:'center',
                 overflow:'visible'}}>
      <OrbitalPortrait/>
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
