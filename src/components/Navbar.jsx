import { useState } from 'react';
import { navigate } from '../router.js';

/* Three links only — Services removed */
const NAV = [
  { label: 'Home',     path: '/'         },
  { label: 'About',    path: '/about'    },
  { label: 'Projects', path: '/projects' },
];

/** Accept activePath prop from parent so active state is driven by real route */
export default function Navbar({ activePath = '/' }) {
  const [menuOpen, setMenu] = useState(false);

  const handleNav = (path) => {
    navigate(path);
    setMenu(false);
  };

  const isActive = (path) =>
    path === '/'
      ? activePath === '/'
      : activePath.startsWith(path);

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
    border: 'none',
  });

  return (
    <header style={{ width:'100%', background:'transparent', padding:'12px 0 14px', position:'relative', zIndex:50 }}>

      {/* ── Centered nav pill ── */}
      <nav
        aria-label="Primary Navigation"
        style={{
          display:'inline-flex', alignItems:'center', justifyContent:'center',
          gap: 2,
          background:'#0E1015',
          border:'1px solid rgba(255,255,255,0.07)',
          borderRadius: 999,
          padding:'6px 10px',
          boxShadow:'0 4px 24px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.05)',
          position:'relative', left:'50%', transform:'translateX(-50%)',
        }}
      >
        {/* Desktop links */}
        <div className="hidden sm:flex items-center gap-1">
          {NAV.map(({ label, path }) => {
            const on = isActive(path);
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleNav(path)}
                className="no-min"
                style={linkStyle(on)}
                onMouseEnter={e => { if (!on) { e.currentTarget.style.background='rgba(255,107,26,.12)'; e.currentTarget.style.color='#FF8533'; }}}
                onMouseLeave={e => { if (!on) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(232,230,218,.88)'; }}}
              >{label}</button>
            );
          })}
        </div>

        {/* Mobile hamburger */}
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
          {NAV.map(({ label, path }) => {
            const on = isActive(path);
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleNav(path)}
                style={{
                  display:'block', width:'100%', textAlign:'left',
                  padding:'14px 20px',
                  fontFamily:"'Space Grotesk',sans-serif",
                  fontWeight: on ? 700 : 500, fontSize:'0.9rem',
                  color: on ? '#FF6B1A' : 'rgba(232,230,218,.85)',
                  borderBottom:'1px solid rgba(255,255,255,.05)',
                  background: on ? 'rgba(255,107,26,.08)' : 'transparent',
                  border: 'none', borderBottomWidth: 1,
                  borderBottomStyle: 'solid',
                  borderBottomColor: 'rgba(255,255,255,.05)',
                  cursor:'pointer',
                }}
              >{label}</button>
            );
          })}
        </div>
      )}
    </header>
  );
}
