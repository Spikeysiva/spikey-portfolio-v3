import { useState } from 'react';

const NAV = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
];

const S = {
  header: {
    width: '100%',
    background: 'linear-gradient(180deg,#FF7A29 0%,#E8530A 100%)',
    padding: '11px 20px 17px',
    borderRadius: '0 0 36px 36px',
    position: 'relative', zIndex: 50,
    boxShadow: '0 8px 36px rgba(255,107,26,0.35)',
  },
  nav: {
    maxWidth: 820, margin: '0 auto',
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', gap: 10,
    background: '#0E1015',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 999,
    padding: '8px 10px 8px 22px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.05)',
  },
  logo: {
    fontFamily: "'Space Grotesk',sans-serif",
    fontWeight: 800, fontSize: '1.08rem',
    letterSpacing: '0.08em', color: '#FFFFFF',
    textDecoration: 'none',
    display: 'inline-flex', alignItems: 'flex-start',
    cursor: 'pointer', userSelect: 'none', flexShrink: 0,
  },
  links: { display: 'flex', alignItems: 'center', gap: 3 },
};

export default function Navbar() {
  const [active, setActive] = useState('Home');

  return (
    <header style={S.header}>
      <nav aria-label="Primary Navigation" style={S.nav}>
        <a href="#home" onClick={() => setActive('Home')} style={S.logo}>
          SPIKEY
          <sup style={{ fontSize: '0.48rem', marginLeft: 2, marginTop: 3, color: '#FF6B1A' }}>®</sup>
        </a>

        <div style={S.links}>
          {NAV.map(({ label, href }) => {
            const on = active === label;
            return (
              <a
                key={label} href={href}
                onClick={() => setActive(label)}
                style={{
                  padding: '7px 16px', borderRadius: 999,
                  fontSize: '0.76rem',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontWeight: on ? 700 : 500,
                  textDecoration: 'none', cursor: 'pointer',
                  transition: 'all .2s',
                  background: on ? '#FF6B1A' : 'transparent',
                  color: on ? '#080A12' : 'rgba(232,230,218,.88)',
                  boxShadow: on ? '0 0 18px rgba(255,107,26,.5),inset 0 1px 0 rgba(255,255,255,.15)' : 'none',
                }}
                onMouseEnter={e => { if (!on) { e.currentTarget.style.background = 'rgba(255,107,26,.12)'; e.currentTarget.style.color = '#FF8533'; }}}
                onMouseLeave={e => { if (!on) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(232,230,218,.88)'; }}}
              >{label}</a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
