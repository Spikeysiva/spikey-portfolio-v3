import { useState, useEffect } from 'react';

const NAV = [
  { href: '#home',     label: 'Home' },
  { href: '#about',    label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact',  label: 'Studio ↗' },
];

export default function Navbar() {
  const [active,  setActive]  = useState('#home');
  const [menuOpen, setMenu]   = useState(false);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const ids = ['home','about','projects','services','contact'];
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setActive(href);
    setMenu(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      style={{
        width: '100%', maxWidth: 960, margin: '0 auto',
        background: 'linear-gradient(180deg,#FF6B1A 0%,#CC5514 100%)',
        borderBottomLeftRadius: 44, borderBottomRightRadius: 44,
        padding: '16px 24px 22px',
        boxShadow: '0 10px 35px rgba(255,107,26,.22)',
        position: 'relative', zIndex: 100,
      }}
    >
      <nav style={{
        background: '#101218', borderRadius: 9999,
        padding: '10px 20px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        gap: 16, maxWidth: 780, margin: '0 auto',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.06)',
      }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={e => go(e, '#home')}
          style={{
            fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800,
            fontSize: '1.2rem', letterSpacing: '.04em', color: '#F3ECDA',
            textDecoration: 'none', display: 'inline-flex', alignItems: 'flex-start',
          }}
        >
          SPIKEY<sup style={{ fontSize: '.55rem', marginLeft: 2, color: 'rgba(255,107,26,.8)' }}>®</sup>
        </a>

        {/* Desktop links */}
        <div className="nav-links-row" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {NAV.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => go(e, l.href)}
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: '.83rem',
                fontWeight: active === l.href ? 700 : 500,
                color:      active === l.href ? '#101218' : 'rgba(243,236,218,.8)',
                background: active === l.href ? '#FF6B1A' : 'transparent',
                padding: '6px 15px', borderRadius: 9999,
                textDecoration: 'none', transition: 'all .2s', whiteSpace: 'nowrap',
              }}
            >{l.label}</a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-ham"
          onClick={() => setMenu(o => !o)}
          aria-label="Toggle menu"
          style={{
            display: 'none', width: 38, height: 38,
            background: '#FF6B1A', border: 'none', borderRadius: 10,
            cursor: 'pointer', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: 5,
          }}
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: 18, height: 2, background: '#101218',
              borderRadius: 2, display: 'block',
              transform:
                menuOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)' :
                menuOpen && i === 1 ? 'scaleX(0)' :
                menuOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
              transition: 'transform .2s',
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: '50%',
          transform: 'translateX(-50%)',
          background: '#101218', border: '1px solid rgba(255,107,26,.2)',
          borderRadius: 18, padding: 12, marginTop: 8,
          minWidth: 200, zIndex: 200,
          boxShadow: '0 20px 40px rgba(0,0,0,.7)',
        }}>
          {NAV.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => go(e, l.href)}
              style={{
                display: 'block', padding: '10px 16px', borderRadius: 12,
                fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600,
                fontSize: '.9rem', textDecoration: 'none', marginBottom: 4,
                color:      active === l.href ? '#101218' : '#F3ECDA',
                background: active === l.href ? '#FF6B1A' : 'transparent',
              }}
            >{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
