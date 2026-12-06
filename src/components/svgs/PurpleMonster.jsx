export default function PurpleMonster({ size = 196 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="pFur" cx="45%" cy="35%" r="60%">
          <stop offset="0%"   stopColor="#A855F7" />
          <stop offset="65%"  stopColor="#6B21A8" />
          <stop offset="100%" stopColor="#3B0764" />
        </radialGradient>
        <linearGradient id="hGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#E9D5FF" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
      </defs>
      {/* Horns */}
      <path d="M56 54 C38 44,34 26,44 16 C48 28,56 36,68 42 Z" fill="url(#hGrad)" />
      <path d="M144 54 C162 44,166 26,156 16 C152 28,144 36,132 42 Z" fill="url(#hGrad)" />
      {/* Arms */}
      <path d="M44 118 C20 112,12 96,22 86 C32 78,42 92,54 102 Z" fill="url(#pFur)" />
      <path d="M156 118 C180 112,188 96,178 86 C168 78,158 92,146 102 Z" fill="url(#pFur)" />
      {/* Body */}
      <path d="M52 72 Q58 46 82 44 Q100 36 118 44 Q142 46 148 72 Q166 96 158 134 Q152 168 126 174 L74 174 Q48 168 42 134 Q34 96 52 72 Z" fill="url(#pFur)" />
      {/* Eye whites */}
      <circle cx="84" cy="76" r="14" fill="#FFFFFF" />
      <circle cx="112" cy="78" r="12" fill="#FFFFFF" />
      {/* Irises */}
      <circle cx="87" cy="76" r="6"   fill="#2E1065" />
      <circle cx="110" cy="78" r="5"  fill="#2E1065" />
      {/* Pupils / shine */}
      <circle cx="89" cy="74" r="2"   fill="#FFFFFF" />
      <circle cx="112" cy="76" r="1.8" fill="#FFFFFF" />
      {/* Angry brows */}
      <path d="M68 62 L96 68"  stroke="#3B0764" strokeWidth="5" strokeLinecap="round" />
      <path d="M128 64 L102 69" stroke="#3B0764" strokeWidth="5" strokeLinecap="round" />
      {/* Mouth */}
      <path d="M64 106 Q100 94 136 106 Q142 142 100 144 Q58 142 64 106 Z" fill="#1E0736" />
      {/* Tongue */}
      <path d="M80 134 Q100 120 120 134 Q114 143 100 143 Q86 143 80 134 Z" fill="#F472B6" />
      {/* Teeth */}
      <polygon points="74,104 82,116 90,103"   fill="#FFFFFF" />
      <polygon points="110,103 118,116 126,104" fill="#FFFFFF" />
      <polygon points="76,138 83,127 90,139"   fill="#FFFFFF" />
      <polygon points="110,139 117,127 124,138" fill="#FFFFFF" />
    </svg>
  );
}
