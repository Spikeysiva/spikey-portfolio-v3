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
      Sculpted orange header — forms the TOP portion of the outer depth frame.
      rounded-b corners merge visually with the HeroPortal depth frame below.
    */
    <header className="w-full max-w-[960px] mx-auto bg-gradient-to-b from-[#FF7A29] to-[#E8530A] rounded-b-[40px] px-5 pt-4 pb-6 shadow-[0_8px_32px_rgba(255,107,26,0.35),0_2px_0_rgba(255,107,26,0.6)]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-[800px] mx-auto bg-[#0E1015] rounded-full px-5 py-2.5 flex items-center justify-between gap-4 shadow-[0_4px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)]"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setActive('Home')}
          className="font-sans font-extrabold text-[1.15rem] tracking-widest text-white inline-flex items-start cursor-pointer select-none"
        >
          SPIKEY<sup className="text-[9px] ml-0.5 mt-0.5 text-[#FF6B1A]">®</sup>
        </a>

        {/* Nav links */}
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
