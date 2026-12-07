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
    <header
      style={{
        width: '100%', maxWidth: 960, margin: '0 auto',
        padding: '12px 20px 14px',
        background: 'rgba(10,11,16,0.0)',   /* fully transparent — depth frame provides bg */
      }}
    >
      {/* Pill nav bar */}
      <nav
        aria-label="Primary Navigation"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 16,
          background: 'rgba(10,11,18,0.88)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 999,
          padding: '8px 10px 8px 20px',
          boxShadow:
            '0 0 0 1px rgba(255,107,26,0.18), 0 8px 32px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.05)',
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
            textDecoration: 'none', display: 'inline-flex', alignItems: 'flex-start',
            cursor: 'pointer', userSelect: 'none',
          }}
        >
          SPIKEY
          <sup style={{ fontSize: '0.5rem', marginLeft: 2, color: '#FF6B1A', marginTop: 3 }}>®</sup>
        </a>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                style={{
                  padding: '7px 18px',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: isActive ? 700 : 500,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: isActive ? '#FF6B1A' : 'transparent',
                  color: isActive ? '#0A0B10' : 'rgba(232,230,217,0.85)',
                  boxShadow: isActive ? '0 0 18px rgba(255,107,26,0.5), inset 0 1px 0 rgba(255,255,255,0.15)' : 'none',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,107,26,0.12)'; e.currentTarget.style.color = '#FF8533'; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(232,230,217,0.85)'; } }}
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
