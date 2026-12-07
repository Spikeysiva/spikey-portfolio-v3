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
      Orange sculpted bar — flat bottom merges flush with the HeroPortal
      outer depth frame top. No rounded-bottom so the two orange surfaces read as one.
    */
    <header
      className="w-full max-w-[960px] mx-auto px-5 pt-3 pb-5"
      style={{
        background: 'linear-gradient(180deg, #FF7A29 0%, #E8530A 100%)',
        borderRadius: '24px 24px 0 0',
        boxShadow: '0 -4px 0 rgba(255,107,26,0.3), 0 8px 0 #CC4A08',
      }}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[800px] mx-auto rounded-full px-5 py-2.5 flex items-center justify-between gap-4"
        style={{
          background: '#0E1015',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <a
          href="#home"
          onClick={() => setActive('Home')}
          className="font-sans font-extrabold text-[1.1rem] tracking-widest text-white inline-flex items-start cursor-pointer select-none"
        >
          SPIKEY<sup className="text-[9px] ml-0.5 mt-0.5 text-[#FF6B1A]">®</sup>
        </a>

        <div className="flex items-center gap-1 sm:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-[0.8rem] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#FF6B1A] text-[#0E1015] font-bold shadow-[0_0_14px_rgba(255,107,26,0.5)]'
                    : 'text-[#E8E6D9] hover:bg-[#FF6B1A]/15 hover:text-[#FF8533]'
                }`}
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
