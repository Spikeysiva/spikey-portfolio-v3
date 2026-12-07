import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
];

export default function Navbar() {
  const [active, setActive] = useState('Home');

  return (
    /*
      Sculpted orange top bar: rounded bottom corners, sits above
      the hero depth frame which also has a flat-top.
      The orange header + depth frame read as one connected sculpted shape.
    */
    <header style={{
      width: '100%',
      background: 'linear-gradient(180deg, #FF7A29 0%, #E8530A 100%)',
      padding: '12px 20px 18px',
      borderRadius: '0 0 36px 36px',
      position: 'relative',
      zIndex: 50,
      boxShadow: '0 8px 36px rgba(255,107,26,0.35), 0 2px 0 rgba(255,140,60,0.4)',
    }}>
      {/* Dark pill nav */}
      <nav
        aria-label="Primary Navigation"
        style={{
          maxWidth: 820,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          background: '#0E1015',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 999,
          padding: '8px 10px 8px 22px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setActive('Home')}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: '1.1rem',
            letterSpacing: '0.08em', color: '#FFFFFF',
            textDecoration: 'none',
            display: 'inline-flex', alignItems: 'flex-start',
            cursor: 'pointer', userSelect: 'none', flexShrink: 0,
          }}
        >
          SPIKEY
          <sup style={{ fontSize: '0.5rem', marginLeft: 2, marginTop: 3, color: '#FF6B1A' }}>®</sup>
        </a>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: isActive ? 700 : 500,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: isActive ? '#FF6B1A' : 'transparent',
                  color: isActive ? '#080A12' : 'rgba(232,230,218,0.88)',
                  boxShadow: isActive
                    ? '0 0 18px rgba(255,107,26,0.5), inset 0 1px 0 rgba(255,255,255,0.15)'
                    : 'none',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,107,26,0.12)'; e.currentTarget.style.color = '#FF8533'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(232,230,218,0.88)'; }}}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
