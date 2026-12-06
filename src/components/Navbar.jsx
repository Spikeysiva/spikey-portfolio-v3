import { useState, useEffect } from 'react';

const NAV = [
  { href: '#home',     label: 'Home' },
  { href: '#about',    label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#contact',  label: 'Studio ↗' },
];

export default function Navbar() {
  const [active, setActive]   = useState('#home');
  const [menuOpen, setMenu]   = useState(false);

  useEffect(() => {
    const ids = ['home','about','projects','services','contact'];
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive('#'+e.target.id); }),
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
      className="w-full mx-auto"
      style={{
        maxWidth: 960,
        background: 'linear-gradient(180deg,#DFF216 0%,#C6D80E 100%)',
        borderBottomLeftRadius: 44,
        borderBottomRightRadius: 44,
        padding: '16px 24px 22px',
        boxShadow: '0 10px 35px rgba(214,232,20,.18)',
        position: 'relative',
        zIndex: 100,
      }}
    >
      <nav
        className="flex items-center justify-between gap-4 mx-auto"
        style={{
          background: '#111209',
          borderRadius: 9999,
          padding: '10px 20px',
          maxWidth: 780,
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={e => go(e, '#home')}
          className="font-sans font-extrabold text-xl tracking-wide text-white no-underline flex items-start shrink-0"
        >
          SPIKEY<sup className="text-[0.52rem] ml-0.5 text-ink-muted">®</sup>
        </a>

        {/* Desktop links */}
        <div className="nav-links-row flex items-center gap-1">
          {NAV.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => go(e, l.href)}
              className="font-sans text-[0.83rem] no-underline rounded-full px-4 py-1.5 transition-all duration-200 whitespace-nowrap"
              style={{
                fontWeight: active === l.href ? 700 : 500,
                color: active === l.href ? '#111209' : 'rgba(232,230,217,.85)',
                background: active === l.href ? '#D6E814' : 'transparent',
              }}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Hamburger (hidden on desktop via CSS) */}
        <button
          className="nav-ham hidden items-center justify-center rounded-[10px] shrink-0"
          style={{ width: 38, height: 38, background: '#D6E814', border: 'none', cursor: 'pointer', flexDirection: 'column', gap: 5 }}
          onClick={() => setMenu(o => !o)}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: 18, height: 2, background: '#111209', borderRadius: 2, display: 'block',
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
        <div
          className="absolute left-1/2 -translate-x-1/2 z-50 rounded-[18px] p-3"
          style={{ top: '100%', background: '#111209', marginTop: 8, minWidth: 200, boxShadow: '0 20px 40px rgba(0,0,0,.6)' }}
        >
          {NAV.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => go(e, l.href)}
              className="block rounded-xl px-4 py-2.5 font-sans font-semibold text-[0.9rem] no-underline mb-1"
              style={{
                color: active === l.href ? '#111209' : '#F5F2E6',
                background: active === l.href ? '#D6E814' : 'transparent',
              }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
