import { useState, useRef, useEffect } from 'react';

/* ── Purple furry monster mascot ─────────────────────────
   Drop public/purple-monster.png to use the real image,
   or keep this SVG which matches the 3D character design.
─────────────────────────────────────────────────────── */
const MONSTER_SRC = '/purple-monster.png';

function PurpleMonster({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 220" aria-label="Purple monster mascot">
      <defs>
        {/* Body fur — rich purple radial */}
        <radialGradient id="pm_body" cx="50%" cy="42%" r="55%">
          <stop offset="0%"   stopColor="#8B5CF6"/>
          <stop offset="55%"  stopColor="#6D28D9"/>
          <stop offset="100%" stopColor="#3B0764"/>
        </radialGradient>
        {/* Orange horn */}
        <linearGradient id="pm_horn" x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%"   stopColor="#FFA500"/>
          <stop offset="100%" stopColor="#D97706"/>
        </linearGradient>
        {/* Eye whites */}
        <radialGradient id="pm_eyeW" cx="38%" cy="35%" r="62%">
          <stop offset="0%"   stopColor="#FFFFFF"/>
          <stop offset="100%" stopColor="#E8E8E8"/>
        </radialGradient>
        {/* Orange iris */}
        <radialGradient id="pm_iris" cx="40%" cy="38%" r="58%">
          <stop offset="0%"   stopColor="#FB923C"/>
          <stop offset="100%" stopColor="#C2410C"/>
        </radialGradient>
        {/* Feet / claws orange */}
        <linearGradient id="pm_claw" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#FB923C"/>
          <stop offset="100%" stopColor="#D97706"/>
        </linearGradient>
        {/* Fur texture shadow */}
        <radialGradient id="pm_shad" cx="50%" cy="60%" r="50%">
          <stop offset="0%"   stopColor="transparent"/>
          <stop offset="100%" stopColor="rgba(30,0,80,.35)"/>
        </radialGradient>
      </defs>

      {/* ── Orange horns ── */}
      <path d="M68 55 C55 30, 45 10, 60 2 C68 14, 72 32, 78 48 Z"
        fill="url(#pm_horn)" stroke="#92400E" strokeWidth="1"/>
      <path d="M132 55 C145 30, 155 10, 140 2 C132 14, 128 32, 122 48 Z"
        fill="url(#pm_horn)" stroke="#92400E" strokeWidth="1"/>

      {/* ── Main body — big round fluffy circle ── */}
      <ellipse cx="100" cy="130" rx="80" ry="78" fill="url(#pm_body)"/>
      {/* Fur shadow overlay */}
      <ellipse cx="100" cy="140" rx="80" ry="78" fill="url(#pm_shad)"/>

      {/* ── Arms ── */}
      {/* Left arm */}
      <ellipse cx="28" cy="140" rx="20" ry="28" fill="url(#pm_body)" transform="rotate(-15 28 140)"/>
      {/* Right arm */}
      <ellipse cx="172" cy="140" rx="20" ry="28" fill="url(#pm_body)" transform="rotate(15 172 140)"/>

      {/* ── Orange claws on arms ── */}
      {/* Left claws */}
      <ellipse cx="16"  cy="162" rx="5" ry="7" fill="url(#pm_claw)" transform="rotate(-25 16 162)"/>
      <ellipse cx="26"  cy="168" rx="5" ry="7" fill="url(#pm_claw)" transform="rotate(-5 26 168)"/>
      <ellipse cx="37"  cy="165" rx="5" ry="7" fill="url(#pm_claw)" transform="rotate(15 37 165)"/>
      {/* Right claws */}
      <ellipse cx="184" cy="162" rx="5" ry="7" fill="url(#pm_claw)" transform="rotate(25 184 162)"/>
      <ellipse cx="174" cy="168" rx="5" ry="7" fill="url(#pm_claw)" transform="rotate(5 174 168)"/>
      <ellipse cx="163" cy="165" rx="5" ry="7" fill="url(#pm_claw)" transform="rotate(-15 163 165)"/>

      {/* ── Feet ── */}
      <ellipse cx="68"  cy="204" rx="26" ry="14" fill="url(#pm_body)"/>
      <ellipse cx="132" cy="204" rx="26" ry="14" fill="url(#pm_body)"/>
      {/* Foot claws */}
      {[52,64,76,88].map((x,i) => (
        <ellipse key={i} cx={x} cy={214} rx="4.5" ry="6.5" fill="url(#pm_claw)"/>
      ))}
      {[112,124,136,148].map((x,i) => (
        <ellipse key={i} cx={x} cy={214} rx="4.5" ry="6.5" fill="url(#pm_claw)"/>
      ))}

      {/* ── Eye whites ── */}
      <ellipse cx="78"  cy="108" rx="22" ry="24" fill="url(#pm_eyeW)"/>
      <ellipse cx="122" cy="108" rx="22" ry="24" fill="url(#pm_eyeW)"/>

      {/* ── Orange iris ── */}
      <circle cx="80"  cy="110" r="13" fill="url(#pm_iris)"/>
      <circle cx="120" cy="110" r="13" fill="url(#pm_iris)"/>

      {/* ── Pupils ── */}
      <circle cx="82"  cy="112" r="8" fill="#111"/>
      <circle cx="118" cy="112" r="8" fill="#111"/>

      {/* ── Eye shine highlights ── */}
      <circle cx="77"  cy="106" r="3.5" fill="white" opacity=".9"/>
      <circle cx="84"  cy="112" r="1.8" fill="white" opacity=".6"/>
      <circle cx="115" cy="106" r="3.5" fill="white" opacity=".9"/>
      <circle cx="122" cy="112" r="1.8" fill="white" opacity=".6"/>

      {/* ── Mouth ── */}
      <path d="M82 136 Q100 148 118 136" fill="none" stroke="#3B0764" strokeWidth="3" strokeLinecap="round"/>

      {/* ── White fangs ── */}
      <polygon points="93,138 88,152 98,138"  fill="white"/>
      <polygon points="107,138 102,152 112,138" fill="white"/>
    </svg>
  );
}

/* ── Image component: real photo with SVG fallback ───── */
function MonsterImage() {
  const [imgFailed, setImgFailed] = useState(false);
  if (!imgFailed) {
    return (
      <img
        src={MONSTER_SRC}
        alt="Purple monster mascot"
        draggable={false}
        onError={() => setImgFailed(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', userSelect: 'none' }}
      />
    );
  }
  return <PurpleMonster size={96} />;
}
const ROLE_SPECIALTY = {
  'Creative':          'Concept-driven thinking that turns ideas into visuals.',
  'Designer':          'Brand identity, print, packaging & digital design.',
  '& Visual Creator':  'Video editing, 2D animation & storytelling.',
};

const ROLES = ['Creative', 'Designer', '& Visual Creator'];

/* ── keyframes injected once ──────────────────────────── */
const KEYFRAMES = `
@keyframes abBounce {
  0%,100% { transform: translateY(0) rotate(0deg) scale(1); }
  25%      { transform: translateY(-12px) rotate(-4deg) scale(1.08); }
  60%      { transform: translateY(4px) rotate(2deg) scale(0.97); }
  80%      { transform: translateY(-5px) rotate(-1deg) scale(1.03); }
}
@keyframes abBadgePop {
  0%   { opacity:0; transform:translateY(6px) scale(.7); }
  20%  { opacity:1; transform:translateY(-4px) scale(1.1); }
  80%  { opacity:1; transform:translateY(-4px) scale(1); }
  100% { opacity:0; transform:translateY(-10px) scale(.8); }
}
@keyframes abPulse {
  0%,100% { opacity:1; }
  50%     { opacity:.35; }
}
@keyframes abStatusIn {
  from { opacity:0; transform: translateY(-6px) scale(.96); }
  to   { opacity:1; transform: translateY(0) scale(1); }
}
`;

export default function AboutCard() {
  const [activeRole,     setActiveRole]     = useState(null);
  const [showStatus,     setShowStatus]     = useState(false);
  const [bouncing,       setBouncing]       = useState(false);
  const [showBadge,      setShowBadge]      = useState(false);
  const [avatarHovered,  setAvatarHovered]  = useState(false);
  const bounceTimer  = useRef(null);
  const badgeTimer   = useRef(null);

  /* Cleanup on unmount */
  useEffect(() => () => {
    clearTimeout(bounceTimer.current);
    clearTimeout(badgeTimer.current);
  }, []);

  const handleMonsterClick = () => {
    if (bouncing) return;
    setBouncing(true);
    setShowBadge(true);
    bounceTimer.current = setTimeout(() => setBouncing(false), 700);
    badgeTimer.current  = setTimeout(() => setShowBadge(false),  1600);
  };

  const avatarBorder = avatarHovered
    ? '3px solid #FF6B1A'
    : '3px solid #2962FF';
  const avatarShadow = avatarHovered
    ? '0 0 28px rgba(255,107,26,.65), 0 8px 24px rgba(0,0,0,.4)'
    : '0 0 24px rgba(41,98,255,.45), 0 8px 24px rgba(0,0,0,.4)';

  return (
    <section id="about" className="relative mt-8">
      {/* inject keyframes once */}
      <style>{KEYFRAMES}</style>

      {/* ── ABOUT ME tab ──────────────────────────────── */}
      <button
        type="button"
        onClick={() => setShowStatus(s => !s)}
        className="absolute -top-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-6 py-1.5 rounded-t-xl text-[0.72rem] font-extrabold tracking-widest uppercase whitespace-nowrap cursor-pointer transition-all duration-200"
        style={{
          background: showStatus
            ? 'linear-gradient(90deg,rgba(255,107,26,.18) 0%,rgba(41,98,255,.18) 100%)'
            : 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: '#F3ECDA',
          boxShadow: showStatus
            ? '0 0 18px rgba(255,107,26,.2)'
            : '0 -4px 16px rgba(0,0,0,.35)',
        }}
        aria-pressed={showStatus}
        title="Toggle availability status"
      >
        <span style={{ color: '#FF6B1A', fontSize: 10 }}>♦</span>
        ABOUT ME
        <span style={{ color: '#2962FF', fontSize: 10 }}>♦</span>
      </button>

      {/* ── Availability status pill ──────────────────── */}
      {showStatus && (
        <div
          className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-1.5 rounded-full whitespace-nowrap text-[0.68rem] font-semibold"
          style={{
            background: 'rgba(10,13,22,0.92)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,107,26,.4)',
            color: '#F3ECDA',
            boxShadow: '0 0 16px rgba(255,107,26,.18)',
            animation: 'abStatusIn .2s ease both',
          }}
          aria-live="polite"
        >
          {/* Pulsing orange dot */}
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: '#FF6B1A', animation: 'abPulse 1.4s ease-in-out infinite' }}
          />
          Available for Projects • Chennai, India
        </div>
      )}

      {/* ── Main glass card ───────────────────────────── */}
      <div
        className="relative rounded-[28px] overflow-visible"
        style={{
          background: 'rgba(14,17,27,.78)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,.10)',
          boxShadow: [
            'inset 8px 0 40px rgba(255,107,26,.07)',
            'inset -8px 0 40px rgba(41,98,255,.07)',
            'inset 0 1px 0 rgba(255,255,255,.06)',
            '0 24px 60px rgba(0,0,0,.65)',
          ].join(', '),
        }}
      >
        {/* Orange left accent bar */}
        <div
          aria-hidden="true"
          className="absolute -left-3 top-4 bottom-4 w-5 rounded-2xl z-0"
          style={{
            background: 'linear-gradient(180deg,#FF6B1A 0%,#CC5514 100%)',
            boxShadow: '-4px 0 18px rgba(255,107,26,.55)',
          }}
        />

        {/* 3-col: avatar | bio | role pills */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] items-center gap-6 px-6 sm:px-9 py-8">

          {/* ── Monster avatar ── */}
          <div className="flex justify-center sm:justify-start">
            <div
              className="relative cursor-pointer select-none"
              style={{ width: 112, height: 112 }}
              onClick={handleMonsterClick}
              onMouseEnter={() => setAvatarHovered(true)}
              onMouseLeave={() => setAvatarHovered(false)}
              title="Click me!"
            >
              {/* "Hey!" floating micro-badge */}
              {showBadge && (
                <span
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 z-30 text-[11px] font-extrabold text-[#0A0B10] bg-[#FF6B1A] rounded-full px-2 py-0.5 whitespace-nowrap pointer-events-none"
                  style={{
                    boxShadow: '0 0 10px rgba(255,107,26,.7)',
                    animation: 'abBadgePop 1.6s ease both',
                  }}
                >
                  Hey!
                </span>
              )}

              {/* Avatar box */}
              <div
                className="w-full h-full rounded-[20px] flex items-center justify-center overflow-hidden"
                style={{
                  background: 'linear-gradient(145deg,#1A1D28 0%,#0f1220 100%)',
                  border: avatarBorder,
                  boxShadow: avatarShadow,
                  transition: 'border .3s, box-shadow .3s',
                  animation: bouncing ? 'abBounce .7s cubic-bezier(.34,1.56,.64,1) both' : 'none',
                }}
              >
                {/* Uses real photo when public/purple-monster.png exists, falls back to SVG */}
                <MonsterImage />
              </div>
            </div>
          </div>

          {/* ── Bio ── */}
          <div className="text-center sm:text-left">
            <h2
              className="font-extrabold leading-tight mb-2"
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: 'clamp(1.5rem,3.5vw,2.3rem)',
                letterSpacing: '-0.02em',
                color: '#F3ECDA',
              }}
            >
              SPIKEY
            </h2>

            <p
              className="text-sm leading-relaxed font-medium max-w-[52ch] mx-auto sm:mx-0"
              style={{ fontFamily: "'Space Grotesk',sans-serif", color: 'rgba(243,236,218,.72)' }}
            >
              A Graphic Designer and Visual Creator from Chennai, India.
              I design visuals, edit videos and build digital experiences that tell a story.
            </p>

            {/* Specialty highlight — updates when a role pill is clicked */}
            <div
              className="mt-3 min-h-[1.6em]"
              aria-live="polite"
            >
              {activeRole && (
                <p
                  className="text-xs font-semibold"
                  style={{
                    color: '#FF8533',
                    fontFamily: "'JetBrains Mono',monospace",
                    letterSpacing: '.03em',
                    animation: 'abStatusIn .18s ease both',
                  }}
                >
                  → {ROLE_SPECIALTY[activeRole]}
                </p>
              )}
            </div>
          </div>

          {/* ── Role pills ── */}
          <div className="flex justify-center sm:justify-end shrink-0">
            <div
              className="rounded-[18px] px-5 py-4 flex flex-col gap-1.5"
              style={{
                background: 'rgba(255,255,255,.05)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(41,98,255,.28)',
                boxShadow: '0 4px 20px rgba(0,0,0,.3)',
              }}
            >
              {ROLES.map(role => {
                const isActive = activeRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setActiveRole(r => r === role ? null : role)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-bold text-left cursor-pointer transition-all duration-200"
                    style={{
                      background: isActive ? 'rgba(255,107,26,.18)' : 'transparent',
                      border: `1px solid ${isActive ? 'rgba(255,107,26,.55)' : 'transparent'}`,
                      color: isActive ? '#FF8533' : 'rgba(243,236,218,.85)',
                      boxShadow: isActive ? '0 0 12px rgba(255,107,26,.2)' : 'none',
                    }}
                  >
                    <span
                      className="text-[11px] shrink-0 transition-colors duration-200"
                      style={{ color: isActive ? '#FF6B1A' : 'rgba(255,107,26,.4)' }}
                    >
                      •
                    </span>
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
