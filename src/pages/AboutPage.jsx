import { navigate } from '../router.js';

/* ── Software tool tiles ── */
const TOOLS = [
  { abbr:'Ps',  name:'Photoshop',      ac:'#31A8FF', bg:'#001e36' },
  { abbr:'Ai',  name:'Illustrator',    ac:'#FF9A00', bg:'#1a0a00' },
  { abbr:'Ae',  name:'After Effects',  ac:'#9999FF', bg:'#0d0d2b' },
  { abbr:'Pr',  name:'Premiere Pro',   ac:'#9999FF', bg:'#0d0d2b' },
  { abbr:'Lr',  name:'Lightroom',      ac:'#4FCCFF', bg:'#001a28' },
  { abbr:'CD',  name:'CorelDRAW',      ac:'#44DD44', bg:'#001a00' },
  { abbr:'DV',  name:'DaVinci Resolve',ac:'#AA66FF', bg:'#150028' },
];

/* ── Discipline rows ── */
const DISCIPLINES = [
  { icon:'◈', label:'Brand Identity & Logo Design',    desc:'Full visual identity systems — logotype, mark, palette, typography, guidelines.' },
  { icon:'▶', label:'Video Editing & Color Grading',   desc:'Commercial cuts, Premiere Pro timelines, DaVinci grade, branded graphics.' },
  { icon:'◎', label:'2D Animation & Motion Graphics',  desc:'After Effects rigs, logo stings, explainers, social motion kits.' },
  { icon:'◇', label:'Illustration & Icon Design',      desc:'Editorial illustration, 48-icon systems, character design, poster series.' },
  { icon:'⬡', label:'Packaging & Print Design',        desc:'Die-cut boxes, foil stamp, Pantone palette, sleeve labels, gift systems.' },
  { icon:'✦', label:'Social Media & Content Strategy', desc:'Scroll-stopping carousels, Reels, grid systems, launch campaign kits.' },
  { icon:'◉', label:'3D Motion & Visual Experiences',  desc:'Cinema 4D explorations, 3D text animation, immersive product visualisation.' },
];

export default function AboutPage() {
  return (
    <div style={{ overflowX:'clip' }}>

      {/* ── Page header ── */}
      <div
        className="w-full max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-10"
        style={{ paddingTop:'clamp(2rem,5vw,4rem)' }}
      >
        {/* Eyebrow */}
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:16 }}>
          <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF6B1A', display:'inline-block', boxShadow:'0 0 8px rgba(255,107,26,.7)' }}/>
          <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.72rem', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(245,240,225,.55)' }}>About Me</span>
        </div>

        {/* Title */}
        <h1 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(2rem,5.5vw,3.8rem)', letterSpacing:'-.03em', color:'#F5F0E1', lineHeight:1.05, marginBottom:8 }}>
          Creative Director<br/>
          <span style={{ color:'#FF6B1A' }}>&amp;</span> Designer
        </h1>
        <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.72rem', letterSpacing:'.18em', textTransform:'uppercase', color:'rgba(245,240,225,.4)', marginBottom:48 }}>
          Based in Chennai, India — Working with Brands Worldwide
        </p>

        {/* ── Two-col profile ── */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16" style={{ marginBottom:72 }}>

          {/* Left — avatar + status */}
          <div style={{ flexShrink:0, display:'flex', flexDirection:'column', alignItems:'center', gap:20 }}>
            {/* Avatar circle */}
            <div style={{
              width:'clamp(140px,20vw,200px)', height:'clamp(140px,20vw,200px)',
              borderRadius:'50%',
              background:'linear-gradient(135deg,rgba(255,107,26,.18) 0%,rgba(41,98,255,.18) 100%)',
              border:'2px solid rgba(255,107,26,.35)',
              display:'flex', alignItems:'center', justifyContent:'center',
              overflow:'hidden', flexShrink:0,
            }}>
              <img
                src="/assets/spikey-color-portrait.png"
                alt="SPIKEY Portrait"
                style={{ width:'130%', height:'130%', objectFit:'cover', objectPosition:'center top', marginTop:16 }}
                onError={e => { e.currentTarget.style.display='none'; }}
              />
            </div>

            {/* Status pill */}
            <div style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'rgba(41,98,255,.12)', border:'1px solid rgba(41,98,255,.4)',
              borderRadius:999, padding:'8px 18px',
            }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'#44FF88', display:'inline-block', boxShadow:'0 0 8px rgba(68,255,136,.8)', animation:'pulse 2s ease-in-out infinite' }}/>
              <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.72rem', letterSpacing:'.1em', color:'rgba(245,240,225,.85)' }}>Available for Work</span>
            </div>

            {/* Meta rows */}
            <div style={{ display:'flex', flexDirection:'column', gap:10, width:'100%', maxWidth:200 }}>
              {[
                ['ROLE',      'Creative Director'],
                ['LOCATION',  'Chennai, India'],
                ['EXPERTISE', 'Brand · Motion · 3D'],
                ['EXPERIENCE','5+ Years'],
              ].map(([k,v]) => (
                <div key={k} style={{ display:'flex', flexDirection:'column', gap:2 }}>
                  <span style={{ fontFamily:'monospace', fontSize:'.55rem', letterSpacing:'.12em', textTransform:'uppercase', color:'rgba(245,240,225,.35)' }}>{k}</span>
                  <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.8rem', color:'#F5F0E1' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — bio + disciplines */}
          <div style={{ flex:1 }}>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(1.1rem,2.5vw,1.5rem)', color:'#F5F0E1', marginBottom:16, letterSpacing:'-.01em' }}>
              Hi, I'm <span style={{ color:'#FF6B1A' }}>Spikey</span>
            </h2>
            <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:400, fontSize:'clamp(.9rem,1.5vw,1.05rem)', lineHeight:1.75, color:'rgba(245,240,225,.72)', marginBottom:16 }}>
              I design visual identities, animations, and immersive digital experiences that tell compelling stories. Specialising in branding, video editing, 2D animation, and 3D motion — I help brands communicate with clarity and impact.
            </p>
            <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:400, fontSize:'clamp(.9rem,1.5vw,1.05rem)', lineHeight:1.75, color:'rgba(245,240,225,.6)', marginBottom:32 }}>
              Every project starts with a conversation and ends with something that makes the brand unforgettable. Whether it's a logo system, a motion reel, or a full packaging suite — I bring craft, intention, and a sharp eye for detail to every deliverable.
            </p>

            {/* CTA row */}
            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                style={{
                  background:'#FF6B1A', color:'#080A12', border:'none',
                  borderRadius:999, padding:'12px 28px',
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:'.9rem',
                  cursor:'pointer', transition:'background .2s',
                  boxShadow:'0 0 20px rgba(255,107,26,.4)',
                }}
                onMouseEnter={e=>{ e.currentTarget.style.background='#FF8533'; }}
                onMouseLeave={e=>{ e.currentTarget.style.background='#FF6B1A'; }}
              >View My Work →</button>
              <button
                type="button"
                onClick={() => navigate('/')}
                style={{
                  background:'transparent', color:'rgba(245,240,225,.75)',
                  border:'1px solid rgba(245,240,225,.2)',
                  borderRadius:999, padding:'12px 28px',
                  fontFamily:"'Space Grotesk',sans-serif", fontWeight:600, fontSize:'.9rem',
                  cursor:'pointer', transition:'all .2s',
                }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='#FF6B1A'; e.currentTarget.style.color='#FF6B1A'; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(245,240,225,.2)'; e.currentTarget.style.color='rgba(245,240,225,.75)'; }}
              >← Back to Home</button>
            </div>
          </div>
        </div>

        {/* ── Core disciplines ── */}
        <div style={{ marginBottom:72 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:28 }}>
            <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:'#F5F0E1' }}>Core Disciplines</span>
            <div style={{ flex:1, height:1, background:'rgba(245,240,225,.08)' }}/>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DISCIPLINES.map(({ icon, label, desc }) => (
              <div
                key={label}
                style={{
                  borderRadius:16,
                  background:'rgba(14,16,24,.7)',
                  border:'1px solid rgba(245,240,225,.07)',
                  padding:'20px 22px',
                  transition:'border-color .2s',
                }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='rgba(255,107,26,.3)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='rgba(245,240,225,.07)'; }}
              >
                <div style={{ fontSize:'1.4rem', marginBottom:10, lineHeight:1 }}
                  aria-hidden="true">{icon}</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:'.85rem', color:'#F5F0E1', marginBottom:6 }}>{label}</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:400, fontSize:'.78rem', lineHeight:1.6, color:'rgba(245,240,225,.5)' }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Software tools ── */}
        <div style={{ marginBottom:72 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:28 }}>
            <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontSize:'clamp(1.1rem,2.5vw,1.4rem)', color:'#F5F0E1' }}>Creative Software</span>
            <div style={{ flex:1, height:1, background:'rgba(245,240,225,.08)' }}/>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
            {TOOLS.map(({ abbr, name, ac, bg }) => (
              <div
                key={abbr}
                title={name}
                style={{
                  display:'flex', flexDirection:'column', alignItems:'center', gap:8,
                  borderRadius:14,
                  background: bg,
                  border:`1.5px solid ${ac}44`,
                  padding:'16px 20px',
                  minWidth:80, cursor:'default',
                  transition:'border-color .2s, transform .2s',
                }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor=ac; e.currentTarget.style.transform='translateY(-3px)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor=ac+'44'; e.currentTarget.style.transform='none'; }}
              >
                <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:900, fontStyle:'italic', fontSize:'1.3rem', color: ac, letterSpacing:'-.02em' }}>{abbr}</span>
                <span style={{ fontFamily:'monospace', fontSize:'.58rem', letterSpacing:'.1em', textTransform:'uppercase', color:'rgba(245,240,225,.45)', textAlign:'center' }}>{name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
