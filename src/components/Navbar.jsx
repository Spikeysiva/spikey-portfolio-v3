import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
];

export default function Navbar() {
  const [active, setActive] = useState('Home');

  return (
    <header className="w-full max-w-[960px] mx-auto bg-gradient-to-b from-[#FF7A29] to-[#F25C05] rounded-b-[44px] px-5 pt-5 pb-7 shadow-[0_12px_36px_rgba(255,107,26,0.22)]">
      <nav
        aria-label="Primary Navigation"
        className="max-w-[780px] mx-auto bg-[#0E1015] rounded-full px-6 py-2.5 flex items-center justify-between gap-4 shadow-xl"
      >
        <a
          href="#home"
          onClick={() => setActive('Home')}
          className="font-sans font-extrabold text-xl tracking-wider text-white inline-flex items-start"
        >
          SPIKEY<sup className="text-[10px] ml-0.5 text-gray-400">®</sup>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FF6B1A] text-[#0E1015] font-bold shadow-[0_0_16px_rgba(255,107,26,0.45)]'
                    : 'text-[#E8E6D9] font-medium hover:bg-[#FF6B1A]/15 hover:text-[#FF8533]'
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
