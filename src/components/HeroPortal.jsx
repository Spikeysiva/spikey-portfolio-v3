import React, { useState } from 'react';

const PILL_MODES = {
  Design: {
    highlight: 'Graphic Design',
    caption: 'Brand identities, posters, packaging & editorial visuals crafted to stand out.',
    target: '#projects',
  },
  Edit: {
    highlight: 'Video Editing',
    caption: 'High-retention cuts, pacing, color grading & sound design for creators and brands.',
    target: '#projects',
  },
  Create: {
    highlight: '2D Animation',
    caption: 'Expressive character motion, explainer loops & kinetic storytelling.',
    target: '#services',
  },
  Brand: {
    highlight: 'Branding',
    caption: 'Complete visual systems, logos & cohesive art direction from concept to launch.',
    target: '#services',
  },
};

const TAGS = ['Graphic Design', 'Video Editing', '2D Animation', 'Branding', 'Visual Storytelling'];

export default function HeroPortal({ onOpenReel }) {
  const [activeMode, setActiveMode] = useState('Design');
  const [loadCount, setLoadCount] = useState(6);
  const [roar, setRoar] = useState(false);
  const [ghostFloat, setGhostFloat] = useState(false);
  const [tagSpin, setTagSpin] = useState(false);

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
    }, 90);
  };

  const triggerRoar = () => {
    setRoar(true);
    setTimeout(() => setRoar(false), 600);
  };

  return (
    <section id="home" className="relative mt-7">
      <div className="relative bg-gradient-to-br from-[#2B201B] via-[#171A24] to-[#111522] border border-[#2962FF]/40 rounded-[34px] px-6 sm:px-10 pt-7 pb-14 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Left Orange & Right Cobalt Side Capsules */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-36 rounded-full bg-gradient-to-b from-[#FF8533] to-[#E65100] shadow-[0_0_20px_rgba(255,107,26,0.55)]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-4 top-1/2 -translate-y-1/2 w-3.5 h-36 rounded-full bg-gradient-to-b from-[#448AFF] to-[#1D4ED8] shadow-[0_0_20px_rgba(41,98,255,0.6)]"
        />

        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-6 relative">
          {/* LEFT: Hanging Star Tag + "Creative Design Studio from Chennai, India." */}
          <div className="flex flex-col items-center md:items-start md:pl-5">
            <div className="flex items-center gap-3.5 -mt-2 md:-mt-11">
              <div className="w-4 h-4 rounded-full border border-[#FF6B1A]/60 bg-[#0E1015] mt-6" />
              <button
                type="button"
                onClick={() => setTagSpin((s) => !s)}
                title="Click Studio Pass"
                className={`relative w-12 h-[72px] bg-[#101218] border border-[#FF6B1A]/40 rounded-xl flex items-center justify-center shadow-xl transition-transform duration-500 cursor-pointer ${
                  tagSpin ? 'rotate-[386deg]' : 'rotate-[24deg] hover:rotate-[14deg]'
                }`}
              >
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-9 border-[3.5px] border-[#F3ECDA] rounded-full" />
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#FF6B1A">
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
                </svg>
              </button>
            </div>

            <div className="mt-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#F3ECDA] text-center md:text-left">
              Creative
              <br />
              Design Studio
              <br />
              <span className="text-[#FF8533] font-semibold">from Chennai, India.</span>
            </div>
          </div>

          {/* CENTER: Interactive Purple Monster Mascot Portal */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={triggerRoar}
              title="Click Mascot!"
              className={`relative w-48 h-48 sm:w-52 sm:h-52 -mt-2 rounded-full bg-[radial-gradient(circle_at_40%_35%,#D6E814_0%,#A8B80A_100%)] border-4 border-[#0E1015] shadow-[0_0_0_3px_rgba(255,107,26,0.45),0_18px_38px_rgba(0,0,0,0.6)] flex items-center justify-center cursor-pointer transition-transform duration-300 ${
                roar ? 'scale-105 -rotate-2' : 'hover:scale-[1.03]'
              }`}
            >
              {/* Comic Burst Lines */}
              <svg className="absolute top-1 -right-7 w-11 h-11" viewBox="0 0 50 50" fill="none">
                <line x1="6" y1="14" x2="22" y2="4" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round" />
                <line x1="12" y1="24" x2="36" y2="18" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round" />
                <line x1="14" y1="34" x2="32" y2="38" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round" />
              </svg>

              {/* Furry Purple Monster SVG */}
              <svg width="184" height="184" viewBox="0 0 200 200">
                <defs>
                  <radialGradient id="purpleFur" cx="45%" cy="35%" r="60%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="65%" stopColor="#6B21A8" />
                    <stop offset="100%" stopColor="#3B0764" />
                  </radialGradient>
                  <linearGradient id="hornGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F3E8FF" />
                    <stop offset="100%" stopColor="#7E22CE" />
                  </linearGradient>
                </defs>
                <path d="M56 54 C38 44, 34 26, 44 16 C48 28, 56 36, 68 42 Z" fill="url(#hornGrad)" />
                <path d="M144 54 C162 44, 166 26, 156 16 C152 28, 144 36, 132 42 Z" fill="url(#hornGrad)" />
                <path d="M44 118 C20 112, 12 96, 22 86 C32 78, 42 92, 54 102 Z" fill="url(#purpleFur)" />
                <path d="M156 118 C180 112, 188 96, 178 86 C168 78, 158 92, 146 102 Z" fill="url(#purpleFur)" />
                <path
                  d="M52 72 Q58 46 82 44 Q100 36 118 44 Q142 46 148 72 Q166 96 158 134 Q152 168 126 174 L74 174 Q48 168 42 134 Q34 96 52 72 Z"
                  fill="url(#purpleFur)"
                />
                <circle cx="84" cy="76" r="14" fill="#FFFFFF" />
                <circle cx="112" cy="78" r="12" fill="#FFFFFF" />
                <circle cx="87" cy="76" r="6" fill="#2E1065" />
                <circle cx="110" cy="78" r="5" fill="#2E1065" />
                <circle cx="89" cy="74" r="2" fill="#FFFFFF" />
                <circle cx="112" cy="76" r="1.8" fill="#FFFFFF" />
                <path d="M68 62 L96 68" stroke="#3B0764" strokeWidth="5" strokeLinecap="round" />
                <path d="M128 64 L102 69" stroke="#3B0764" strokeWidth="5" strokeLinecap="round" />
                <path d="M64 106 Q100 94 136 106 Q142 142 100 144 Q58 142 64 106 Z" fill="#1E0736" />
                <path d="M80 134 Q100 120 120 134 Q114 143 100 143 Q86 143 80 134 Z" fill="#F472B6" />
                <polygon points="74,104 82,116 90,103" fill="#FFFFFF" />
                <polygon points="110,103 118,116 126,104" fill="#FFFFFF" />
                <polygon points="76,138 83,127 90,139" fill="#FFFFFF" />
                <polygon points="110,139 117,127 124,138" fill="#FFFFFF" />
              </svg>
            </button>
          </div>

          {/* RIGHT: Interactive LOADING... Bar + Pixel Wizard Ghost (Small Box Removed) */}
          <div className="flex flex-col items-center md:items-end md:pr-5">
            <button
              type="button"
              onClick={handleReloadBar}
              title="Click to boost creative charge"
              className="group cursor-pointer text-center"
            >
              <div className="w-36 h-4 border border-[#F3ECDA]/80 rounded-full p-0.5 flex gap-0.5 bg-black/40 group-hover:border-[#FF6B1A] transition">
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-[2px] transition-all duration-200 ${
                      i < loadCount ? 'bg-[#FF6B1A]' : 'bg-transparent'
                    }`}
                  />
                ))}
              </div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#E2DFD0] mt-1.5 group-hover:text-[#FF8533]">
                {loadCount >= 9 ? 'READY!' : 'LOADING...'}
              </div>
            </button>

            {/* Pixel Wizard Ghost */}
            <button
              type="button"
              onClick={() => setGhostFloat((g) => !g)}
              title="Boo! Click Pixel Ghost"
              className={`mt-5 md:mr-4 cursor-pointer transition-transform duration-300 ${
                ghostFloat ? '-translate-y-3 scale-110' : 'hover:-translate-y-1.5'
              }`}
            >
              <svg width="58" height="58" viewBox="0 0 16 16" shapeRendering="crispEdges">
                <rect x="7" y="1" width="2" height="1" fill="#9333EA" />
                <rect x="6" y="2" width="4" height="1" fill="#7E22CE" />
                <rect x="5" y="3" width="6" height="1" fill="#9333EA" />
                <rect x="4" y="4" width="8" height="1" fill="#FF6B1A" />
                <rect x="3" y="5" width="10" height="1" fill="#6B21A8" />
                <rect x="4" y="6" width="8" height="6" fill="#FFFFFF" />
                <rect x="3" y="8" width="10" height="4" fill="#FFFFFF" />
                <rect x="4" y="12" width="2" height="2" fill="#FFFFFF" />
                <rect x="7" y="12" width="2" height="2" fill="#FFFFFF" />
                <rect x="10" y="12" width="2" height="2" fill="#FFFFFF" />
                <rect x="6" y="8" width="1" height="2" fill="#0E1015" />
                <rect x="9" y="8" width="1" height="2" fill="#0E1015" />
              </svg>
            </button>
          </div>
        </div>

        {/* Center Pixel Wordmark & Tagline */}
        <div className="text-center -mt-1 relative z-10">
          <h1
            style={{ fontFamily: "'Silkscreen', monospace" }}
            className="text-5xl sm:text-7xl md:text-[5.2rem] leading-none tracking-tight text-[#F7F4E8] drop-shadow-[0_6px_24px_rgba(0,0,0,0.6)] inline-flex items-start"
          >
            SPIKEY<sup className="font-sans text-lg sm:text-xl font-bold ml-1 mt-2 text-gray-300">®</sup>
          </h1>

          <button
            type="button"
            onClick={onOpenReel}
            className="mx-auto mt-2 font-mono text-sm sm:text-lg tracking-[0.32em] text-[#EAE7D8] hover:text-[#FF8533] transition flex items-center justify-center gap-2 cursor-pointer"
          >
            CREATIVE PORTFOLIO <span className="text-[#FF6B1A] tracking-normal">↗</span>
          </button>

          {/* Interactive Discipline Tags */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-gray-400">
            {TAGS.map((tag, i) => {
              const isHighlighted = PILL_MODES[activeMode]?.highlight === tag;
              return (
                <React.Fragment key={tag}>
                  <span
                    className={`transition-colors duration-200 ${
                      isHighlighted ? 'text-[#FF8533] font-bold' : ''
                    }`}
                  >
                    {tag}
                  </span>
                  {i < TAGS.length - 1 && <span>•</span>}
                </React.Fragment>
              );
            })}
          </div>

          {/* Live Mode Caption */}
          <p className="mt-2.5 text-xs text-[#6EA0FF] font-medium max-w-md mx-auto min-h-[18px]">
            {PILL_MODES[activeMode].caption}
          </p>
        </div>

        {/* Interactive Bottom Overlapping Pill: Design | Edit | Create | Brand */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20 bg-[#101218] border-2 border-[#FF6B1A] rounded-full p-1.5 flex items-center gap-1 shadow-[0_12px_28px_rgba(0,0,0,0.6)]">
          {Object.keys(PILL_MODES).map((mode, idx, arr) => {
            const isSelected = activeMode === mode;
            return (
              <React.Fragment key={mode}>
                <button
                  type="button"
                  onClick={() => setActiveMode(mode)}
                  onDoubleClick={() => {
                    const el = document.querySelector(PILL_MODES[mode].target);
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-4 sm:px-6 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF6B1A] text-[#0E1015] shadow-[0_0_16px_rgba(255,107,26,0.5)]'
                      : 'text-[#F3ECDA] hover:text-[#FF8533]'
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
