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
      Full-width orange header banner — solid vivid orange top bar.
      Contains the floating dark glass pill nav centred inside.
    */
    <header style={{
      width: '100%',
      background: 'linear-gradient(180deg, #FF6B1A 0%, #E05A0A 100%)',
      padding: '10px 20px 16px',
      position: 'relative',
      zIndex: 50,
      boxShadow: '0 6px 32px rgba(255,107,26,0.45), 0 2px 0 rgba(255,140,60,0.5)',
    }}>
      {/* Floating pill nav */}
      <nav
        aria-label="Primary Navigation"
        style={{
          maxWidth: 820,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          background: 'rgba(8, 10, 18, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 999,
          padding: '8px 10px 8px 22px',
          boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setActive('Home')}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800, fontSize: '1.08rem',
            letterSpacing: '0.08em', color: '#FFFFFF',
            textDecoration: 'none',
            display: 'inline-flex', alignItems: 'flex-start',
            cursor: 'pointer', userSelect: 'none', flexShrink: 0,
          }}
        >
          SPIKEY
          <sup style={{ fontSize: '0.5rem', marginLeft: 2, marginTop: 2, color: '#FF6B1A' }}>®</sup>
        </a>

        {/* Links */}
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
                  fontSize: '0.76rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: isActive ? 700 : 500,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: isActive ? '#FF6B1A' : 'transparent',
                  color: isActive ? '#080A12' : 'rgba(230,228,215,0.88)',
                  boxShadow: isActive
                    ? '0 0 20px rgba(255,107,26,0.55), inset 0 1px 0 rgba(255,255,255,0.18)'
                    : 'none',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,107,26,0.12)'; e.currentTarget.style.color = '#FF8533'; }}}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(230,228,215,0.88)'; }}}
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
