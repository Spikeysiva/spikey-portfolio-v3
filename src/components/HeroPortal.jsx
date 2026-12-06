import React, { useState } from 'react';

const PORTRAIT_SRC = '/spikey-portrait.png';

const PILL_MODES = {
  Design: { highlight: 'Graphic Design', target: '#projects' },
  Edit: { highlight: 'Video Editing', target: '#projects' },
  Create: { highlight: '2D Animation', target: '#services' },
  Brand: { highlight: 'Branding', target: '#services' },
};

const TAGS = [
  { label: 'Graphic Design', mode: 'Design' },
  { label: 'Video Editing', mode: 'Edit' },
  { label: '2D Animation', mode: 'Create' },
  { label: 'Branding', mode: 'Brand' },
  { label: 'Visual Storytelling', mode: 'Create' },
];

export default function HeroPortal({ onOpenReel }) {
  const [activeMode, setActiveMode] = useState('Edit');
  const [loadCount, setLoadCount] = useState(6);
  const [tagActive, setTagActive] = useState(false);
  const [portraitPulse, setPortraitPulse] = useState(false);
  const [coinFlip, setCoinFlip] = useState(false);
  const [coinCount, setCoinCount] = useState(1);

  const handleReloadBar = () => {
    setLoadCount(1);
    let step = 1;
    const timer = setInterval(() => {
      step += 1;
      setLoadCount(step);
      if (step >= 9) {
        clearInterval(timer);
        setTimeout(() => setLoadCount(6), 700);
      }
    }, 85);
  };

  const handleCoinClick = () => {
    setCoinFlip((prev) => !prev);
    setCoinCount((c) => c + 1);
  };

  const handleModeClick = (mode) => {
    setActiveMode(mode);
    const el = document.querySelector(PILL_MODES[mode].target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative mt-7">
      <div className="relative bg-gradient-to-br from-[#2B201B] via-[#171A24] to-[#111522] border border-[#2962FF]/40 rounded-[34px] px-6 sm:px-10 pt-7 pb-14 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Left Orange & Right Cobalt Side Capsules (Interactive) */}
        <button
          type="button"
          onClick={handleReloadBar}
          title="Boost energy"
          className="hidden sm:block absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-36 rounded-full bg-gradient-to-b from-[#FF8533] to-[#E65100] shadow-[0_0_20px_rgba(255,107,26,0.55)] cursor-pointer hover:scale-y-110 transition-transform"
        />
        <button
          type="button"
          onClick={handleCoinClick}
          title="Collect studio token"
          className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-36 rounded-full bg-gradient-to-b from-[#448AFF] to-[#1D4ED8] shadow-[0_0_20px_rgba(41,98,255,0.6)] cursor-pointer hover:scale-y-110 transition-transform"
        />

        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-6 relative">
          {/* LEFT: Interactive Hanging Star Tag + Interactive LOADING... Bar */}
          <div className="flex flex-col items-center md:items-start md:pl-5">
            <div className="flex items-center gap-3.5 -mt-2 md:-mt-11">
              <button
                type="button"
                onClick={() => setTagActive((s) => !s)}
                aria-label="Toggle studio ring"
                className="w-4 h-4 rounded-full border border-[#FF6B1A]/70 bg-[#0E1015] mt-6 cursor-pointer hover:scale-125 hover:border-[#FF8533] transition"
              />
              <button
                type="button"
                onClick={() => setTagActive((s) => !s)}
                title="Click Studio Pass"
                className={`relative w-12 h-[72px] bg-[#101218] border rounded-xl flex items-center justify-center shadow-xl transition-all duration-500 cursor-pointer hover:scale-110 ${
                  tagActive
                    ? 'rotate-[384deg] border-[#FF8533] shadow-[0_0_22px_rgba(255,107,26,0.65)]'
                    : 'rotate-[24deg] border-[#FF6B1A]/45 hover:rotate-[12deg]'
                }`}
              >
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-9 border-[3.5px] border-[#F3ECDA] rounded-full pointer-events-none" />
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="#FF6B1A"
                  className={`transition-transform duration-300 ${tagActive ? 'scale-125' : ''}`}
                >
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                </svg>
              </button>
            </div>

            {/* Interactive LOADING... Bar on Left */}
            <button
              type="button"
              onClick={handleReloadBar}
              title="Click to recharge"
              className="mt-5 group cursor-pointer text-center md:text-left hover:scale-105 transition-transform"
            >
              <div className="w-36 h-4 border border-[#F3ECDA]/75 rounded-full p-0.5 flex gap-0.5 bg-black/40 group-hover:border-[#FF6B1A] transition">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-[2px] transition-all duration-200 ${
                      i < loadCount ? 'bg-[#FF6B1A]' : 'bg-transparent'
                    }`}
                  />
                ))}
              </div>
              <div className="font-mono text-[11px] tracking-[0.18em] text-[#E2DFD0] mt-1.5 group-hover:text-[#FF8533] transition">
                {loadCount >= 9 ? 'READY!' : 'LOADING...'}
              </div>
            </button>
          </div>

          {/* CENTER: Interactive Portrait Badge */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setPortraitPulse(true);
                setTimeout(() => setPortraitPulse(false), 500);
              }}
              title="Hi, I'm Spikey!"
              className={`relative w-48 h-48 sm:w-52 sm:h-52 -mt-2 rounded-full bg-[radial-gradient(circle_at_40%_35%,#D6E814_0%,#A8B80A_100%)] border-4 border-[#0E1015] shadow-[0_0_0_3px_rgba(255,107,26,0.5),0_18px_38px_rgba(0,0,0,0.6)] flex items-end justify-center overflow-hidden cursor-pointer transition-transform duration-300 ${
                portraitPulse ? 'scale-105 rotate-2' : 'hover:scale-[1.04]'
              }`}
            >
              {/* Comic Burst Lines — outside clip via absolute + overflow-visible on SVG */}
              <svg className="absolute top-1 -right-7 w-11 h-11 pointer-events-none" viewBox="0 0 50 50" fill="none">
                <line x1="6" y1="14" x2="22" y2="4" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="12" y1="24" x2="36" y2="18" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="14" y1="34" x2="32" y2="38" stroke="#FF6B1A" strokeWidth="3.5" strokeLinecap="round" />
              </svg>

              <img
                src={PORTRAIT_SRC}
                alt="Spikey portrait"
                className="w-[92%] h-[92%] object-cover object-top select-none"
                draggable={false}
              />
            </button>
          </div>

          {/* RIGHT: Interactive Glowing Pixel Coin Badge */}
          <div className="flex flex-col items-center md:items-end md:pr-5">
            <button
              type="button"
              onClick={handleCoinClick}
              title="Click to flip coin"
              className={`group relative mt-1 cursor-pointer transition-transform duration-500 hover:scale-110 ${
                coinFlip ? '[transform:rotateY(360deg)]' : ''
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFE066] via-[#FFB703] to-[#FB8500] p-1 shadow-[0_0_25px_rgba(255,183,3,0.55)] flex items-center justify-center border-2 border-[#FFF3B0]">
                <div className="w-full h-full rounded-full border-2 border-[#D97706] flex items-center justify-center font-mono text-lg text-[#78350F]">
                  C
                </div>
              </div>
              <span className="block font-mono text-[10px] tracking-widest text-[#FFB703] text-center mt-1.5 opacity-80 group-hover:opacity-100">
                ×{coinCount}
              </span>
            </button>
          </div>
        </div>

        {/* Center Wordmark (Light Clean Display + Flowing Script Overlay, No Bold) */}
        <div className="text-center mt-2 relative z-10 select-none">
          <div
            onClick={onOpenReel}
            title="Watch Showreel"
            className="relative inline-flex items-center justify-center cursor-pointer group"
          >
            <h1
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 300 }}
              className="text-5xl sm:text-7xl md:text-[5.2rem] leading-none tracking-[0.14em] text-[#F7F4E8] group-hover:text-white transition"
            >
              SPIKEY
              <sup className="font-sans text-base sm:text-lg font-normal ml-0.5 text-gray-400">®</sup>
            </h1>

            <span
              style={{ fontFamily: "'Alex Brush', cursive", fontWeight: 400 }}
              className="absolute -bottom-3 sm:-bottom-4 text-5xl sm:text-7xl md:text-[4.8rem] text-[#FF6B1A] drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)] -rotate-6 group-hover:scale-105 group-hover:text-[#FF8533] transition-all pointer-events-none"
            >
              Spikey
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenReel}
            className="mx-auto mt-5 font-mono text-xs sm:text-base font-normal tracking-[0.34em] text-[#EAE7D8] hover:text-[#FF8533] transition flex items-center justify-center gap-2 cursor-pointer"
          >
            CREATIVE PORTFOLIO <span className="text-[#FF6B1A] tracking-normal">↗</span>
          </button>

          {/* Interactive Discipline Tags */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-xs font-normal text-gray-400">
            {TAGS.map((item, i) => {
              const isHighlighted = PILL_MODES[activeMode]?.highlight === item.label;
              return (
                <React.Fragment key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleModeClick(item.mode)}
                    className={`cursor-pointer transition-colors duration-200 hover:text-[#FF8533] ${
                      isHighlighted ? 'text-[#FF6B1A]' : 'text-gray-400'
                    }`}
                  >
                    {item.label}
                  </button>
                  {i < TAGS.length - 1 && <span className="text-gray-600">•</span>}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Interactive Bottom Pill: Design | Edit | Create | Brand */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 bg-[#101218] border border-[#FF6B1A] rounded-full p-1.5 flex items-center gap-1 shadow-[0_12px_28px_rgba(0,0,0,0.6)]">
          {Object.keys(PILL_MODES).map((mode, idx, arr) => {
            const isSelected = activeMode === mode;
            return (
              <React.Fragment key={mode}>
                <button
                  type="button"
                  onClick={() => handleModeClick(mode)}
                  className={`px-4 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-normal tracking-wide transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF6B1A] text-[#0E1015] shadow-[0_0_16px_rgba(255,107,26,0.5)]'
                      : 'text-[#F3ECDA] hover:text-[#FF8533] hover:bg-white/5'
                  }`}
                >
                  {mode}
                </button>
                {idx < arr.length - 1 && (
                  <span className="text-white/25 text-xs select-none">|</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
