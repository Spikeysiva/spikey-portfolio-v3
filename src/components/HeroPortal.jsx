import React, { useState, Suspense, lazy } from 'react';
import { HeroSculptedBacking } from './SculptedBentoFrame';
import TechText from './TechText';

/* Lazy-load the heavy Three.js Lanyard */
const Lanyard = lazy(() => import('./Lanyard'));

/* ─── constants ───────────────────────────────────────── */
const MODES    = ['Design', 'Edit', 'Create', 'Brand'];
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

/* ─── Lanyard loading skeleton ─────────────────────────── */
function LanyardSkeleton() {
  return (
    <div style={{
      width:'100%', height:'100%',
      display:'flex', alignItems:'center', justifyContent:'center',
      flexDirection:'column', gap:12,
    }}>
      {/* Strap */}
      <div style={{ width:4, height:80, background:'linear-gradient(180deg,rgba(255,107,26,.4),rgba(41,98,255,.4))', borderRadius:4 }}/>
      {/* Card placeholder */}
      <div style={{
        width:120, height:166, borderRadius:12,
        background:'rgba(255,255,255,.04)',
        border:'1px solid rgba(255,255,255,.08)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <span style={{ fontFamily:'monospace', fontSize:10, color:'rgba(245,240,225,.3)', letterSpacing:'.1em' }}>
          LOADING...
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function HeroPortal({ onOpenReel, activeMode, onModeChange }) {
  const [mode,  setMode]  = useState(activeMode ?? 'Design');
  const [bars,  setBars]  = useState(6);
  const [boost, setBoost] = useState(false);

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

  /* glassCard style removed — no inner sub-boxes */

  return (
    <section
      id="home"
      style={{ position:'relative', marginTop:0, paddingTop:12 }}
    >
      {/* ── Sculpted SVG backing plate (z:0) ── */}
      <HeroSculptedBacking />

      {/* ── Main glass card ── */}
      <div
        style={{
          position:'relative', zIndex:10,
          marginBottom:38,
          background:'rgba(14,17,27,.75)',
          backdropFilter:'blur(16px)',
          WebkitBackdropFilter:'blur(16px)',
          border:'1px solid rgba(255,255,255,.10)',
          borderRadius:30,
          padding:'20px 20px 72px',
          overflow:'visible',
          boxShadow:[
            'inset 10px 0 50px rgba(255,107,26,.09)',
            'inset -10px 0 50px rgba(41,98,255,.09)',
            'inset 0 1px 0 rgba(255,255,255,.06)',
            '0 16px 56px rgba(0,0,0,.65)',
          ].join(','),
        }}
      >
        {/* Inner radial tints */}
        <div aria-hidden="true" style={{ position:'absolute', inset:0, borderRadius:30, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 50% 70% at 0% 50%,rgba(255,107,26,.12) 0%,transparent 55%)' }}/>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 50% 70% at 100% 50%,rgba(41,98,255,.12) 0%,transparent 55%)' }}/>
        </div>

        {/* Vertical capsule accents */}
        <button onClick={recharge} title="Boost energy"
          className="hidden sm:block absolute cursor-pointer hover:scale-y-110 transition-transform duration-200"
          style={{ left:11, top:'50%', transform:'translateY(-50%)', width:13, height:110, borderRadius:999, border:'none', zIndex:12, background:'linear-gradient(180deg,#FF8533 0%,#E65100 100%)', boxShadow:'0 0 20px rgba(255,107,26,.7)', }}
        />
        <button title="Cobalt accent"
          className="hidden sm:block absolute"
          style={{ right:11, top:'50%', transform:'translateY(-50%)', width:13, height:110, borderRadius:999, border:'none', zIndex:12, background:'linear-gradient(180deg,#448AFF 0%,#1D4ED8 100%)', boxShadow:'0 0 20px rgba(41,98,255,.7)', cursor:'default' }}
        />

        {/* ══════════════════════════════════════════════════
            SPLIT TWO-COLUMN BENTO
            Left: Lanyard  |  Right: TechText + services + bar
            NO inner sub-card boxes — elements sit directly on the
            main hero glass surface.
        ══════════════════════════════════════════════════ */}
        <div
          className="relative z-10 flex flex-col lg:flex-row gap-6"
          style={{ minHeight: 460 }}
        >

          {/* ── LEFT: 3D Lanyard stage (no box) ── */}
          <div
            className="flex-1 lg:max-w-[48%] relative"
            style={{ minHeight: 440 }}
          >
            <Suspense fallback={<LanyardSkeleton />}>
              <div className="w-full h-full" style={{ minHeight: 440 }}>
                <Lanyard
                  frontImage="/spikey-portrait.png"
                  backImage="/spikey-about-card.png"
                  cardColor="#F5F0E1"
                  strapColor="#141720"
                  orientation="portrait"
                  finish="glossy"
                  metal="silver"
                  size={0.82}
                  strapLength={0.35}
                  strapWidth={0.65}
                  cornerRadius={0.3}
                  gravity={1}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.3}
                  interactive={true}
                  intro={true}
                />
              </div>
            </Suspense>
            {/* "Try dragging" hint — handwritten style, bottom-right of Lanyard area */}
            <div
              aria-hidden="true"
              style={{
                position:'absolute', bottom:14, right:12,
                pointerEvents:'none', userSelect:'none',
                display:'flex', flexDirection:'column', alignItems:'flex-end', gap:2,
              }}
            >
              {/* Curved arrows */}
              <svg width="52" height="28" viewBox="0 0 52 28" fill="none" style={{ opacity:.55 }}>
                {/* left arrow curving down-right */}
                <path d="M4 6 C4 6, 2 14, 10 20 C14 23, 20 24, 24 22"
                  stroke="#F5F0E1" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
                <path d="M24 22 L20 18 M24 22 L22 26"
                  stroke="#F5F0E1" strokeWidth="1.3" strokeLinecap="round"/>
                {/* right arrow */}
                <path d="M36 4 C36 4, 44 8, 46 16 C47 20, 46 24, 42 26"
                  stroke="#F5F0E1" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
                <path d="M42 26 L38 23 M42 26 L44 22"
                  stroke="#F5F0E1" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <span style={{
                fontFamily:"'Alex Brush', cursive",
                fontSize:15, color:'rgba(245,240,225,.65)',
                lineHeight:1, letterSpacing:'.02em',
              }}>
                TRY DRAGGING
              </span>
            </div>
          </div>

          {/* ── RIGHT COLUMN: open layout, no sub-card boxes ── */}
          <div className="flex-1 lg:max-w-[52%] flex flex-col justify-between gap-4 py-2">

            {/* TechText SPIKEY wordmark — open, full height, no border */}
            <div
              className="w-full relative"
              style={{ height:'clamp(160px,22vw,260px)', overflowX: 'clip', flexShrink:0 }}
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

            {/* 12 services + CTA — open, no border */}
            <div className="flex flex-col items-center text-center">
              <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'center', gap:'3px 5px', padding:'0 8px' }}>
                {SERVICES.map((s,i) => (
                  <React.Fragment key={s}>
                    <span
                      role="button" tabIndex={0}
                      style={{ fontFamily:'monospace', fontSize:10, letterSpacing:'.08em', color:'rgba(200,205,220,.75)', textTransform:'uppercase', cursor:'pointer', transition:'color .18s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#FF8533'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(200,205,220,.75)'; }}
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

            {/* LOADING bar — open, no border, centered */}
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

        {/* Bottom-right sparkle ✦ */}
        <div aria-hidden="true" style={{ position:'absolute', bottom:14, right:20, zIndex:5, pointerEvents:'none' }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 1 L10.2 7.8 L17 9 L10.2 10.2 L9 17 L7.8 10.2 L1 9 L7.8 7.8 Z"
              fill="rgba(245,240,225,.22)"/>
          </svg>
        </div>

        {/* ── Bottom interactive mode pill ── */}
        <div style={{
          position:'absolute', bottom:-24, left:'50%', transform:'translateX(-50%)',
          zIndex:20, display:'inline-flex', alignItems:'center', gap:4,
          borderRadius:999,
          background:'rgba(8,10,18,.97)',
          backdropFilter:'blur(12px)',
          border:'1.5px solid rgba(255,107,26,.72)',
          padding:'7px 8px',
          boxShadow:'0 0 22px rgba(255,107,26,.18),0 14px 38px rgba(0,0,0,.7)',
          whiteSpace:'nowrap',
        }}>
          {MODES.map((m, idx) => {
            const on = mode === m;
            return (
              <React.Fragment key={m}>
                <button onClick={()=>handleModeChange(m)}
                  style={{
                    padding:'7px 20px', borderRadius:999,
                    fontSize:12, fontFamily:"'Space Grotesk',sans-serif",
                    fontWeight: on ? 700 : 500, letterSpacing:'.04em',
                    cursor:'pointer', border:'none', transition:'all .2s',
                    background: on ? '#FF6B1A' : 'transparent',
                    color: on ? '#0A0B10' : 'rgba(243,236,218,.85)',
                    boxShadow: on ? '0 0 20px rgba(255,107,26,.55),inset 0 1px 0 rgba(255,255,255,.15)' : 'none',
                  }}
                  onMouseEnter={e=>{if(!on){e.currentTarget.style.color='#FF8533';e.currentTarget.style.background='rgba(255,107,26,.08)';}}}
                  onMouseLeave={e=>{if(!on){e.currentTarget.style.color='rgba(243,236,218,.85)';e.currentTarget.style.background='transparent';}}}
                >{m}</button>
                {idx < MODES.length-1 && <span style={{ color:'rgba(255,255,255,.18)', fontSize:12 }}>|</span>}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
