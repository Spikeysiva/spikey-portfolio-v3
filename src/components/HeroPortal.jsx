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

/* ═══════════════════════════════════════════════════════
   ORBITAL ICONS — 7 software tools arcing around card
═══════════════════════════════════════════════════════ */

/*
  Icon positions are % of a 480×540 viewBox, placed along
  an elliptical arc from bottom-left → upper-left → top → top-right.
  Each icon has: abbr text or SVG, name label, accent color, and
  x/y position as percentages of the container.
*/
const ORBIT_TOOLS = [
  /* bottom-left area */
  { key:'ps',  abbr:'Ps',   name:'Photoshop',    ac:'#31A8FF', x:4,  y:72 },
  /* left-mid */
  { key:'ae',  abbr:'Ae',   name:'After Effects', ac:'#9999FF', x:10, y:52 },
  /* left */
  { key:'lr',  abbr:'Lr',   name:'Lightroom',     ac:'#4FCCFF', x:14, y:34 },
  /* top-left */
  { key:'pr',  abbr:'Pr',   name:'Premiere Pro',  ac:'#EA77FF', x:35, y:6  },
  /* top-right of card */
  { key:'ai',  abbr:'Ai',   name:'Illustrator',   ac:'#FF9A00', x:62, y:12 },
  /* right-upper */
  { key:'cd',  abbr:null,   name:'CorelDRAW',     ac:'#44DD44', x:76, y:28 },
  /* right */
  { key:'dv',  abbr:null,   name:'DaVinci',       ac:'#AA66FF', x:80, y:50 },
];

function CorelIcon({ size=22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <ellipse cx="11" cy="9" rx="6" ry="7" fill="#44DD44" opacity=".9"/>
      <ellipse cx="8.5" cy="6.5" rx="2" ry="3.5" fill="rgba(255,255,255,.25)"/>
      <line x1="11" y1="2" x2="11" y2="16" stroke="rgba(255,255,255,.25)" strokeWidth=".7"/>
      <rect x="8" y="15" width="6" height="4" rx="1.5" fill="#2A6B2A" stroke="#44DD44" strokeWidth=".6"/>
      <line x1="8" y1="15" x2="6" y2="15" stroke="#44DD44" strokeWidth=".8"/>
      <line x1="14" y1="15" x2="16" y2="15" stroke="#44DD44" strokeWidth=".8"/>
    </svg>
  );
}

function DaVinciIcon({ size=22 }) {
  const C=['#FF3B3B','#FF9900','#FFE600','#4BDE80','#3BAAFF','#9B5CFF','#FF3B8F'];
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {C.map((c,i)=>{
        const a0=(i*360/C.length-90)*Math.PI/180, a1=a0+2*Math.PI/C.length;
        const r=9,cx=11,cy=11;
        const x1=cx+r*Math.cos(a0),y1=cy+r*Math.sin(a0),x2=cx+r*Math.cos(a1),y2=cy+r*Math.sin(a1);
        return <path key={i} d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`} fill={c} opacity=".88"/>;
      })}
      <circle cx="11" cy="11" r="4" fill="#141720"/>
      <circle cx="11" cy="11" r="1.5" fill="rgba(255,255,255,.7)"/>
    </svg>
  );
}

function OrbitalIcons() {
  const [active, setActive] = React.useState(null);
  return (
    <>
      {/* Dashed ellipse track */}
      <svg aria-hidden="true" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:1 }} viewBox="0 0 480 540" preserveAspectRatio="xMidYMid meet">
        <ellipse cx="230" cy="270" rx="208" ry="228" fill="none" stroke="rgba(245,240,225,0.07)" strokeWidth="1.2" strokeDasharray="4 7"/>
        {/* Connecting line segments between stops */}
        {ORBIT_TOOLS.map((t,i) => {
          if (i === 0) return null;
          const prev = ORBIT_TOOLS[i-1];
          return <line key={t.key} x1={prev.x/100*480} y1={prev.y/100*540} x2={t.x/100*480} y2={t.y/100*540} stroke="rgba(245,240,225,0.1)" strokeWidth=".8"/>;
        })}
        {/* Dot at each stop */}
        {ORBIT_TOOLS.map(t => (
          <circle key={t.key} cx={t.x/100*480} cy={t.y/100*540} r="2.5" fill="rgba(245,240,225,0.18)"/>
        ))}
      </svg>

      {/* Icons */}
      {ORBIT_TOOLS.map(t => {
        const on = active === t.key;
        return (
          <button
            key={t.key}
            type="button"
            onClick={() => setActive(a => a===t.key ? null : t.key)}
            title={t.name}
            aria-pressed={on}
            style={{
              position:'absolute',
              left:`${t.x}%`, top:`${t.y}%`,
              transform:'translate(-50%,-50%)',
              zIndex:20,
              background:'none', border:'none', cursor:'pointer', padding:0,
              display:'flex', flexDirection:'column', alignItems:'center', gap:4,
            }}
          >
            {/* Icon badge */}
            <div style={{
              width: on ? 48 : 40,
              height: on ? 48 : 40,
              borderRadius: 12,
              background: on
                ? `radial-gradient(circle at 38% 36%, ${t.ac}44, rgba(14,17,27,.95))`
                : 'rgba(14,17,27,0.82)',
              border: `1.5px solid ${on ? t.ac : 'rgba(245,240,225,0.18)'}`,
              boxShadow: on ? `0 0 0 3px ${t.ac}44, 0 0 20px ${t.ac}66` : '0 4px 16px rgba(0,0,0,.5)',
              display:'flex', alignItems:'center', justifyContent:'center',
              transition:'all .25s cubic-bezier(.34,1.56,.64,1)',
              backdropFilter:'blur(8px)',
            }}>
              {t.abbr ? (
                <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize: on ? 15 : 13, fontStyle:'italic', color: on ? t.ac : 'rgba(245,240,225,.7)', transition:'all .2s', letterSpacing:'-.3px' }}>
                  {t.abbr}
                </span>
              ) : t.key==='cd' ? <CorelIcon size={on?22:18}/> : <DaVinciIcon size={on?22:18}/>}
            </div>

            {/* Label badge — only when active */}
            {on && (
              <div style={{
                background:'rgba(14,17,27,.95)', backdropFilter:'blur(8px)',
                border:`1px solid ${t.ac}66`,
                borderRadius:8, padding:'3px 8px',
                fontFamily:"'Space Grotesk',sans-serif", fontWeight:700,
                fontSize:'.62rem', letterSpacing:'.05em', textTransform:'uppercase',
                color: t.ac, whiteSpace:'nowrap',
                boxShadow:`0 0 12px ${t.ac}44`,
                animation:'orbitLabelIn .15s ease both',
              }}>
                {t.name}
              </div>
            )}
          </button>
        );
      })}
      <style>{`@keyframes orbitLabelIn{from{opacity:0;transform:translateY(-4px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}`}</style>
    </>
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

        {/* LEFT: Flip card + orbital software icons arc */}
        <div
          className="flex-1 lg:max-w-[52%] relative flex items-center justify-center"
          style={{ minHeight:'clamp(300px,45vw,500px)' }}
        >
          {/*
            Orbital container — slightly larger than the card to give
            room for icons around the edges. Perspective on this div
            so the flip card inside gets proper 3D depth.
          */}
          <div
            style={{
              position: 'relative',
              width: 'clamp(300px, 42vw, 480px)',
              height: 'clamp(340px, 50vw, 540px)',
            }}
          >
            {/* ── Orbital SVG arc track ── */}
            <svg
              aria-hidden="true"
              style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:1 }}
              viewBox="0 0 480 540"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Subtle elliptical arc running bottom-left → top-right around the card */}
              <ellipse
                cx="230" cy="270" rx="210" ry="230"
                fill="none"
                stroke="rgba(245,240,225,0.07)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {/* Connector dots at each icon stop — drawn per icon position below */}
            </svg>

            {/* ── 3D flip card (centered within orbital area) ── */}
            <div
              style={{
                position: 'absolute',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                perspective: '1200px',
                zIndex: 10,
              }}
            >
              <div
                onClick={() => setCardFlipped(f => !f)}
                aria-label={cardFlipped ? 'Click to see portrait' : 'Click to see About Me'}
                role="button"
                tabIndex={0}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setCardFlipped(f => !f); }}
                style={{
                  position: 'relative',
                  width: 'clamp(190px, 24vw, 270px)',
                  aspectRatio: '3/4',
                  cursor: 'pointer',
                  transformStyle: 'preserve-3d',
                  transform: `rotate(-8deg) ${cardFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'}`,
                  transition: 'transform .7s cubic-bezier(.4,0,.2,1)',
                }}
              >
                {/* FRONT — portrait */}
                <div style={{
                  position:'absolute', inset:0,
                  backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                  borderRadius:24, background:'#F5F0E1',
                  boxShadow:'0 32px 80px rgba(0,0,0,.55)',
                  overflow:'hidden',
                }}>
                  <img
                    src="/spikey-portrait.png" alt="Spikey Siva portrait"
                    style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top center', display:'block', userSelect:'none' }}
                    draggable={false}
                  />
                </div>

                {/* BACK — About Me */}
                <div style={{
                  position:'absolute', inset:0,
                  backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
                  transform:'rotateY(180deg)',
                  borderRadius:24, background:'#F5F0E1',
                  boxShadow:'0 32px 80px rgba(0,0,0,.55)',
                  padding:'clamp(16px,2.5vw,24px)',
                  display:'flex', flexDirection:'column', justifyContent:'space-between',
                  overflow:'hidden',
                }}>
                  <div style={{ height:4, background:'linear-gradient(90deg,#FF6B1A,#2962FF)', borderRadius:2, marginBottom:12 }}/>
                  <div style={{ marginBottom:8 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:3 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="10" r="4" stroke="#FF6B1A" strokeWidth="2"/>
                        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(.9rem,2vw,1.1rem)', color:'#141720' }}>ABOUT ME</span>
                    </div>
                    <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.62rem', letterSpacing:'.14em', textTransform:'uppercase', color:'#FF6B1A' }}>
                      CREATIVE DESIGNER &amp; DEVELOPER
                    </div>
                  </div>
                  <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:500, fontSize:'clamp(.68rem,1.2vw,.8rem)', lineHeight:1.6, color:'rgba(20,23,32,.8)', flex:1 }}>
                    Hi, I'm Spikey. I create visual identities, animations, and digital experiences. Specialised in branding, video editing, and motion design.
                  </p>
                  <div style={{ height:1, background:'rgba(20,23,32,.12)', margin:'8px 0' }}/>
                  <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                    {[['ROLE','Creative Director'],['BASED','Chennai, India'],['EXPERTISE','Brand · Motion · 3D']].map(([l,v]) => (
                      <div key={l} style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <span style={{ fontFamily:'monospace', fontSize:'.55rem', letterSpacing:'.1em', color:'rgba(20,23,32,.4)', textTransform:'uppercase', width:46, flexShrink:0 }}>{l}</span>
                        <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.68rem', color:'#141720' }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ height:4, background:'linear-gradient(90deg,#2962FF,#FF6B1A)', borderRadius:2, marginTop:12 }}/>
                </div>
              </div>
            </div>

            {/* ── Orbital icons — 7 items on elliptical arc ── */}
            <OrbitalIcons />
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
