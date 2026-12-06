export default function CyclopsWaving({ width = 135, height = 120 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 180 160" aria-hidden="true">
      <defs>
        <radialGradient id="lSkin" cx="45%" cy="35%" r="60%">
          <stop offset="0%"   stopColor="#D9F91D"/>
          <stop offset="70%"  stopColor="#84CC16"/>
          <stop offset="100%" stopColor="#3F6212"/>
        </radialGradient>
      </defs>
      {/* Sparkle lines */}
      <line x1="12" y1="45" x2="28" y2="54" stroke="#E5F820" strokeWidth="4" strokeLinecap="round"/>
      <line x1="6"  y1="68" x2="24" y2="68" stroke="#E5F820" strokeWidth="4" strokeLinecap="round"/>
      <line x1="12" y1="90" x2="28" y2="82" stroke="#E5F820" strokeWidth="4" strokeLinecap="round"/>
      {/* Horns */}
      <polygon points="68,36 62,18 78,30" fill="#BEF264"/>
      <polygon points="112,36 118,18 102,30" fill="#BEF264"/>
      {/* Waving arms */}
      <path d="M52 88 C30 74,24 54,36 46 C46 42,52 62,62 74 Z" fill="url(#lSkin)"/>
      <path d="M128 84 C148 64,158 42,146 34 C136 30,128 52,118 68 Z" fill="url(#lSkin)"/>
      {/* Legs */}
      <rect x="66"  y="122" width="16" height="24" rx="8" fill="#65A30D"/>
      <rect x="98"  y="122" width="16" height="24" rx="8" fill="#65A30D"/>
      {/* Body */}
      <circle cx="90" cy="84" r="48" fill="url(#lSkin)"/>
      {/* Single cyclops eye */}
      <circle cx="90" cy="64" r="19" fill="#FFFFFF" stroke="#365314" strokeWidth="2"/>
      <circle cx="90" cy="64" r="9"  fill="#4D7C0F"/>
      <circle cx="90" cy="64" r="4.5" fill="#111209"/>
      <circle cx="93" cy="61" r="2.2" fill="#FFFFFF"/>
      {/* Wide smile */}
      <path d="M64 92 Q90 124 116 92 Q90 100 64 92 Z" fill="#1A2E05"/>
      <path d="M76 104 Q90 96 104 104 Q90 112 76 104 Z" fill="#F43F5E"/>
      {/* Teeth */}
      <rect x="82" y="94" width="6" height="5" rx="1" fill="#FFFFFF"/>
      <rect x="92" y="94" width="6" height="5" rx="1" fill="#FFFFFF"/>
    </svg>
  );
}
