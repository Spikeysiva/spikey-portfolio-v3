import React, { useState } from 'react';
import TechText from './TechText';

/* ─── constants ───────────────────────────────────────── */
const SERVICES = [
  'Logo Design','Brand Identity','Business Card Design',
  'Brochures & Pamphlets','Catalog Design','Video Editing',
  '2D Animation','Illustration','Packaging Design',
  'Product Design','Social Media Content','Print Media',
];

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

/* ═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [mode,        setMode]       = useState(activeMode ?? 'Design');
  const [bars,        setBars]       = useState(6);
  const [boost,       setBoost]      = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);

  /* Keep mode in sync with App but no longer render pill locally */
  const handleModeChange = (m) => { setMode(m); onModeChange?.(m); };

  const rechargeRef = React.useRef(null);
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
    /*
      No glass container. No border. No backdrop-blur. No box-shadow.
      No backing plate. Elements sit directly on the #141720 canvas.
      overflow-x:clip prevents horizontal scroll from capsule glows.
      paddingBottom:38 absorbs the pill that hangs -24px below.
    */
    <section
      id="home"
      style={{ position:'relative', overflowX:'clip', paddingBottom:8 }}
    >

      {/* ── Split two-column layout ── */}
      <div
        className="relative z-10 flex flex-col lg:flex-row gap-6"
        style={{ minHeight:'clamp(360px,60vw,520px)', padding:'clamp(8px,2vw,24px) clamp(16px,3vw,36px) 0' }}
      >

        {/* LEFT: CSS 3D flip card — fixed slanted, click to flip portrait ↔ about */}
        <div
          className="flex-1 lg:max-w-[48%] flex items-center justify-center"
          style={{ minHeight:'clamp(300px,45vw,480px)', perspective: '1200px' }}
        >
          {/* Flip container */}
          <div
            onClick={() => setCardFlipped(f => !f)}
            aria-label={cardFlipped ? 'Click to see portrait' : 'Click to see About Me'}
            role="button"
            tabIndex={0}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setCardFlipped(f => !f); }}
            style={{
              position: 'relative',
              width: 'clamp(220px, 30vw, 320px)',
              aspectRatio: '3/4',
              cursor: 'pointer',
              transformStyle: 'preserve-3d',
              transform: `rotate(-8deg) ${cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'}`,
              transition: 'transform .7s cubic-bezier(.4,0,.2,1)',
            }}
          >
            {/* ── FRONT FACE — portrait ── */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              borderRadius: 24,
              background: '#F5F0E1',
              boxShadow: '0 32px 80px rgba(0,0,0,.55), 0 8px 24px rgba(0,0,0,.3)',
              overflow: 'hidden',
            }}>
              <img
                src="/spikey-portrait.png"
                alt="Spikey Siva portrait"
                style={{
                  width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: 'top center',
                  display: 'block',
                  userSelect: 'none',
                }}
                draggable={false}
              />
            </div>

            {/* ── BACK FACE — About Me ── */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              borderRadius: 24,
              background: '#F5F0E1',
              boxShadow: '0 32px 80px rgba(0,0,0,.55)',
              padding: 'clamp(18px,3vw,28px)',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
            }}>
              {/* Top accent bar */}
              <div style={{ height: 4, background: 'linear-gradient(90deg,#FF6B1A,#2962FF)', borderRadius: 2, marginBottom: 14 }}/>

              {/* Header */}
              <div style={{ marginBottom: 10 }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4,
                }}>
                  {/* Badge icon */}
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="10" r="4" stroke="#FF6B1A" strokeWidth="2"/>
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(1rem,2.2vw,1.25rem)', color:'#141720', letterSpacing:'-.01em' }}>
                    ABOUT ME
                  </span>
                </div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'clamp(.6rem,1.1vw,.72rem)', letterSpacing:'.16em', textTransform:'uppercase', color:'#FF6B1A' }}>
                  CREATIVE DESIGNER &amp; DEVELOPER
                </div>
              </div>

              {/* Bio */}
              <p style={{
                fontFamily:"'Space Grotesk',sans-serif", fontWeight:500,
                fontSize:'clamp(.72rem,1.3vw,.85rem)', lineHeight:1.6,
                color:'rgba(20,23,32,.8)', flex:1,
              }}>
                Hi, I'm Spikey. I create visual identities, animations, and digital experiences that bring ideas to life. Specialised in branding, video editing, and motion design.
              </p>

              {/* Divider */}
              <div style={{ height:1, background:'rgba(20,23,32,.12)', margin:'10px 0' }}/>

              {/* Info rows */}
              <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
                {[
                  { label:'ROLE', value:'Creative Director' },
                  { label:'BASED', value:'Chennai, India' },
                  { label:'EXPERTISE', value:'Brand · Motion · 3D' },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ fontFamily:'monospace', fontSize:'.58rem', letterSpacing:'.1em', color:'rgba(20,23,32,.45)', textTransform:'uppercase', width:52, flexShrink:0 }}>{label}</span>
                    <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.72rem', color:'#141720' }}>{value}</span>
                  </div>
                ))}
              </div>

              {/* Bottom cobalt accent */}
              <div style={{ height:4, background:'linear-gradient(90deg,#2962FF,#FF6B1A)', borderRadius:2, marginTop:14 }}/>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — open on canvas */}
        <div className="flex-1 lg:max-w-[52%] flex flex-col justify-between gap-4 py-2">

          {/* TechText SPIKEY */}
          <div
            className="w-full relative"
            style={{ height:'clamp(120px,18vw,260px)', overflowX:'clip', flexShrink:0 }}
          >
            <TechText
              text="SPIKEY"
              color="#F5F0E1"
              accentColor="#FF6B1A"
              reveal="letter"
              selection={true}
              labels={true}
              specks={15}
              clickKick={true}
              draggable={true}
              bounce={0.4}
              sweep={true}
              fontSize={150}
              fontWeight={700}
              align="center"
              softness={0.7}
              reach={200}
              speed={1}
              strokeWidth={1.5}
              lineStyle="dashed"
              dashLength={4}
              dashGap={2}
              intro="none"
              guides={false}
            />
          </div>

          {/* 12 services + CTA */}
          <div className="flex flex-col items-center text-center">
            <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:'3px 5px', padding:'0 8px' }}>
              {SERVICES.map((s,i) => (
                <React.Fragment key={s}>
                  <span
                    role="button" tabIndex={0}
                    style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.08em', color:'rgba(200,205,220,.75)', textTransform:'uppercase', cursor:'pointer', transition:'color .18s' }}
                    onMouseEnter={e=>{ e.currentTarget.style.color='#FF8533'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.color='rgba(200,205,220,.75)'; }}
                  >{s}</span>
                  {i < SERVICES.length-1 && <span aria-hidden="true" style={{ color:'rgba(200,205,220,.4)', fontSize:10 }}>·</span>}
                </React.Fragment>
              ))}
            </div>
            <button onClick={onOpenReel}
              style={{
                display:'inline-flex', alignItems:'center', gap:6,
                marginTop:10, background:'none', border:'none', cursor:'pointer',
                fontFamily:'monospace', fontSize:11, fontWeight:700, letterSpacing:'.28em',
                textTransform:'uppercase', color:'#EAE7D8', transition:'color .2s',
              }}
              onMouseEnter={e=>{e.currentTarget.style.color='#FF8533';}}
              onMouseLeave={e=>{e.currentTarget.style.color='#EAE7D8';}}
            >
              CREATIVE PORTFOLIO
              <span style={{ color:'#FF6B1A', letterSpacing:0, fontSize:16, fontWeight:700 }}>↗</span>
            </button>
          </div>

          {/* LOADING bar */}
          <div className="flex flex-col items-center">
            <button onClick={recharge} title="Click to recharge"
              style={{ cursor:'pointer', background:'none', border:'none', padding:0, textAlign:'center' }}
              className="group hover:scale-105 transition-transform duration-200"
            >
              <PixelBar n={bars}/>
              <div
                style={{
                  fontFamily:'monospace', fontSize:10, letterSpacing:'.22em', marginTop:7,
                  color: boost ? '#FF8533' : '#8A95A8',
                  transition:'color .3s',
                  textShadow: boost ? '0 0 8px rgba(255,107,26,.55)' : 'none',
                }}
                className="group-hover:text-[#FF8533] transition-colors"
              >
                {boost ? 'READY 100%' : bars >= 9 ? 'BOOSTING!' : 'LOADING...'}
              </div>
            </button>
          </div>

        </div>{/* end right column */}
      </div>{/* end split layout */}

    </section>
  );
}
