import React from "react";

export function HeroSculptedBacking() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-3 -inset-y-2 z-0 select-none"
    >
      <svg
        viewBox="0 0 1200 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="spikeyOrangeWing" x1="0" y1="0" x2="0" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7A29" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FF6B1A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E65100" stopOpacity="0.55" />
          </linearGradient>

          <linearGradient id="spikeyCobaltWing" x1="1200" y1="0" x2="1200" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3D7BFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#2962FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id="spikeyBottomCobaltLip" x1="0" y1="580" x2="1200" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#2962FF" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#2962FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2962FF" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Left sculpted orange cutout wing */}
        <path
          d="M28 42 C10 42, 0 54, 0 72 L0 588 C0 606, 12 620, 30 622 L62 626 L62 42 Z"
          fill="url(#spikeyOrangeWing)"
        />

        {/* Right sculpted cobalt blue cutout wing */}
        <path
          d="M1172 42 C1190 42, 1200 54, 1200 72 L1200 588 C1200 606, 1188 620, 1170 622 L1138 626 L1138 42 Z"
          fill="url(#spikeyCobaltWing)"
        />

        {/* Sculpted bottom cobalt/orange stepped cutout lip with twin circular notches */}
        <path
          d="M44 612 L245 612 C264 612, 274 624, 282 638 C290 652, 304 658, 322 658 L416 658 A22 22 0 0 1 460 658 L740 658 A22 22 0 0 1 784 658 L878 658 C896 658, 910 652, 918 638 C926 624, 936 612, 955 612 L1156 612 L1156 644 C1156 662, 1142 676, 1124 676 L76 676 C58 676, 44 662, 44 644 Z"
          fill="url(#spikeyBottomCobaltLip)"
        />
      </svg>
    </div>
  );
}

export function HeroBottomActionStrip({
  liked = false,
  onToggleLike,
  onShare,
  onOpenReel,
}) {
  return (
    <div className="relative z-10 mx-auto mt-3 flex w-full max-w-5xl items-center justify-between gap-3 px-2 sm:px-4">
      {/* Left Cobalt Heart Button */}
      <button
        type="button"
        onClick={onToggleLike}
        aria-label="Like portfolio"
        className={`flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-all duration-200 ${
          liked
            ? "border-orange-400 bg-[#FF6B1A] text-white shadow-[0_0_20px_rgba(255,107,26,0.45)]"
            : "border-blue-400/40 bg-[#2962FF] text-[#0B0D12] hover:brightness-110"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </button>

      {/* Center Circuit Connector + Clapperboard */}
      <div className="relative flex flex-1 items-center justify-center">
        <div className="hidden h-[1px] flex-1 bg-gradient-to-r from-blue-500/20 via-blue-400/45 to-blue-400/70 sm:block" />
        <div className="hidden h-2 w-2 rounded-full bg-amber-200/80 shadow-[0_0_8px_rgba(254,243,199,0.7)] sm:block" />

        <button
          type="button"
          onClick={onOpenReel}
          aria-label="Preview showreel"
          className="mx-2 flex h-12 w-16 cursor-pointer items-center justify-center rounded-xl border-2 border-[#2962FF] bg-[#0E111A]/90 text-[#2962FF] shadow-[0_0_24px_rgba(41,98,255,0.28)] transition-all duration-200 hover:scale-105 hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
            <path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4z" />
            <path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4H4z" />
            <path d="M8 5l2 6M13 5l2 6" />
            <polygon points="10,14 15,16.5 10,19" fill="currentColor" stroke="none" />
          </svg>
        </button>

        <div className="hidden h-2 w-2 rounded-full bg-amber-200/80 shadow-[0_0_8px_rgba(254,243,199,0.7)] sm:block" />
        <div className="hidden h-[1px] flex-1 bg-gradient-to-l from-blue-500/20 via-blue-400/45 to-blue-400/70 sm:block" />
      </div>

      {/* Right Cobalt Share Button */}
      <button
        type="button"
        onClick={onShare}
        aria-label="Share portfolio"
        className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-blue-400/40 bg-[#2962FF] text-[#0B0D12] transition-all duration-200 hover:brightness-110"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M14 5v4C7 10 4 15 3 20c2.5-3.5 6-5.1 11-5.1V19l7-7-7-7z" />
        </svg>
      </button>
    </div>
  );
}
