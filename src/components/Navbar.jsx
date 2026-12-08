import { useState } from 'react';

const NAV = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
];

export default function Navbar() {
  const [active,  setActive]  = useState('Home');
  const [menuOpen, setMenu]   = useState(false);

  const handleNav = (label) => {
    setActive(label);
    setMenu(false);
  };

  const linkStyle = (on) => ({
    padding: '8px 18px',
    borderRadius: 999,
    fontSize: '0.82rem',
    fontFamily: "'Space Grotesk',sans-serif",
    fontWeight: on ? 700 : 500,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'all .2s',
    display: 'block',
    whiteSpace: 'nowrap',
    background: on ? '#FF6B1A' : 'transparent',
    color: on ? '#080A12' : 'rgba(232,230,218,.88)',
    boxShadow: on ? '0 0 18px rgba(255,107,26,.5)' : 'none',
  });

  return (
    <header style={{ width:'100%', background:'transparent', padding:'12px 0 14px', position:'relative', zIndex:50 }}>
      {/* Main pill nav */}
      <nav
        aria-label="Primary Navigation"
        style={{
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:10,
          background:'#0E1015',
          border:'1px solid rgba(255,255,255,0.07)',
          borderRadius:999,
          padding:'6px 8px 6px 20px',
          boxShadow:'0 4px 24px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        {/* Logo — minimal mark only, text already shown in hero SPIKEY wordmark */}
        <a
          href="#home"
          onClick={() => handleNav('Home')}
          className="no-min"
          style={{
            fontFamily:"'Space Grotesk',sans-serif",
            fontWeight:800, fontSize:'clamp(0.9rem,2vw,1.08rem)',
            letterSpacing:'0.08em', color:'#FF6B1A',
            textDecoration:'none', display:'inline-flex', alignItems:'center',
            cursor:'pointer', userSelect:'none', flexShrink:0,
            minHeight:'unset', minWidth:'unset',
            gap:5,
          }}
        >
          {/* Orange diamond mark */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 0 L14 7 L7 14 L0 7 Z" fill="#FF6B1A"/>
          </svg>
          <sup style={{ fontSize:'0.65rem', color:'rgba(245,240,225,.75)', fontWeight:600, letterSpacing:'.06em' }}>SPIKEY®</sup>
        </a>

        {/* Desktop links — hidden on mobile */}
        <div className="hidden sm:flex items-center gap-1">
          {NAV.map(({ label, href }) => {
            const on = active === label;
            return (
              <a
                key={label} href={href}
                onClick={() => handleNav(label)}
                className="no-min"
                style={linkStyle(on)}
                onMouseEnter={e => { if (!on) { e.currentTarget.style.background='rgba(255,107,26,.12)'; e.currentTarget.style.color='#FF8533'; }}}
                onMouseLeave={e => { if (!on) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(232,230,218,.88)'; }}}
              >{label}</a>
            );
          })}
        </div>

        {/* Mobile hamburger — visible only on xs */}
        <button
          type="button"
          onClick={() => setMenu(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="sm:hidden no-min"
          style={{
            background:'rgba(255,107,26,.12)', border:'1px solid rgba(255,107,26,.3)',
            borderRadius:10, padding:'8px 10px', cursor:'pointer',
            display:'flex', flexDirection:'column', gap:4,
            minHeight:'unset', minWidth:'unset',
          }}
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display:'block', width:18, height:2, borderRadius:2,
              background:'rgba(245,240,225,.8)',
              transform:
                menuOpen && i===0 ? 'rotate(45deg) translate(4px,4px)' :
                menuOpen && i===1 ? 'scaleX(0)' :
                menuOpen && i===2 ? 'rotate(-45deg) translate(4px,-4px)' : 'none',
              transition:'transform .22s',
            }}/>
          ))}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="sm:hidden"
          style={{
            marginTop:8, borderRadius:18,
            background:'rgba(10,12,20,0.98)',
            border:'1px solid rgba(255,255,255,.08)',
            overflow:'hidden',
            boxShadow:'0 20px 40px rgba(0,0,0,.7)',
          }}
        >
          {NAV.map(({ label, href }) => {
            const on = active === label;
            return (
              <a
                key={label} href={href}
                onClick={() => handleNav(label)}
                style={{
                  display:'block', padding:'14px 20px',
                  fontFamily:"'Space Grotesk',sans-serif",
                  fontWeight: on ? 700 : 500, fontSize:'0.9rem',
                  textDecoration:'none',
                  color: on ? '#FF6B1A' : 'rgba(232,230,218,.85)',
                  borderBottom:'1px solid rgba(255,255,255,.05)',
                  background: on ? 'rgba(255,107,26,.08)' : 'transparent',
                  cursor:'pointer',
                }}
              >{label}</a>
            );
          })}
        </div>
      )}
    </header>
  );
}
