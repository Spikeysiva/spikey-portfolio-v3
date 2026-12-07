import { useState } from 'react';

function toast(msg) {
  const el = document.createElement('div');
  el.textContent = msg;
  Object.assign(el.style, {
    position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
    background: '#101218', color: '#FF6B1A',
    fontFamily: "'JetBrains Mono',monospace",
    fontSize: '.72rem', letterSpacing: '.1em',
    padding: '10px 20px', borderRadius: '12px',
    border: '1px solid rgba(255,107,26,.3)', zIndex: 9999,
    boxShadow: '0 8px 24px rgba(0,0,0,.6)',
  });
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

/* Glowing circuit trace with dot nodes */
function GlowTrace({ width = 80, color = 'rgba(41,98,255,0.35)', dotColor = 'rgba(41,98,255,0.6)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <div style={{
        width: 6, height: 6, borderRadius: '50%',
        background: dotColor,
        boxShadow: `0 0 8px ${dotColor}`,
        flexShrink: 0,
      }} />
      <svg width={width} height={2} style={{ display: 'block' }}>
        <line x1="0" y1="1" x2={width} y2="1" stroke={color} strokeWidth="1.2" strokeDasharray="5 3" />
      </svg>
      <div style={{
        width: 4, height: 4, borderRadius: '50%',
        background: dotColor,
        boxShadow: `0 0 6px ${dotColor}`,
        flexShrink: 0,
      }} />
    </div>
  );
}

export default function CircuitDivider({ onShowreel }) {
  const [liked, setLiked] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'SPIKEY® Portfolio', url: location.href });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); toast('LINK COPIED ✓'); }
    } catch {}
  };

  /* Square blue bento tile */
  const BentoTile = ({ children, onClick, label }) => (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        width: 60, height: 60,
        borderRadius: 16,
        background: 'linear-gradient(145deg, #1a2a6e 0%, #0f1a4a 100%)',
        border: '1.5px solid rgba(41,98,255,0.4)',
        boxShadow: '0 0 20px rgba(41,98,255,0.3), 0 6px 18px rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        flexShrink: 0,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.06)'; e.currentTarget.style.boxShadow = '0 0 32px rgba(41,98,255,0.55), 0 10px 24px rgba(0,0,0,0.5)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 20px rgba(41,98,255,0.3), 0 6px 18px rgba(0,0,0,0.5)'; }}
    >
      {children}
    </button>
  );

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, margin: '32px 0 20px' }}>

      {/* Far-left: heart bento tile */}
      <BentoTile onClick={() => setLiked(l => !l)} label="Like">
        <svg width="24" height="24" viewBox="0 0 24 24"
          fill={liked ? '#FF1E8E' : 'rgba(255,255,255,0.75)'}
          style={{ transition: 'fill 0.2s, filter 0.2s', filter: liked ? 'drop-shadow(0 0 6px #FF1E8E)' : 'none' }}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </BentoTile>

      {/* Circuit trace left */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'stretch' }}>
        <GlowTrace width="100%" dotColor="rgba(41,98,255,0.5)" color="rgba(41,98,255,0.3)" />
        <GlowTrace width="100%" dotColor="rgba(255,107,26,0.4)" color="rgba(255,107,26,0.2)" />
      </div>

      {/* Center: dark pill switcher + clapperboard */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'rgba(8,10,18,0.92)',
        backdropFilter: 'blur(12px)',
        border: '1.5px solid rgba(255,255,255,0.07)',
        borderRadius: 999,
        padding: '6px 10px',
        boxShadow: '0 0 0 1px rgba(41,98,255,0.12), 0 8px 32px rgba(0,0,0,0.6)',
      }}>
        {/* Clapperboard play button */}
        <button
          onClick={onShowreel}
          aria-label="Play showreel"
          title="Play Studio Showreel"
          style={{
            background: 'rgba(255,107,26,0.08)',
            border: '1.5px solid rgba(255,107,26,0.5)',
            borderRadius: 14,
            padding: '7px 11px',
            cursor: 'pointer',
            flexShrink: 0,
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,107,26,0.18)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(255,107,26,0.35)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,107,26,0.08)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <svg width="38" height="34" viewBox="0 0 48 44" fill="none">
            <rect x="4" y="15" width="40" height="24" rx="4" fill="rgba(10,13,22,0.9)" stroke="#FF6B1A" strokeWidth="2.5" />
            <path d="M4 13L42 4L44 11L6 20L4 13Z" fill="#FF6B1A" opacity="0.9" />
            {/* Play triangle */}
            <polygon points="21,21 21,33 32,27" fill="#FF6B1A" />
          </svg>
        </button>

        {/* Mode labels */}
        {['Design', 'Edit', 'Create', 'Brand'].map((label, i, arr) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 12, fontWeight: 500,
              color: 'rgba(220,215,200,0.7)',
              letterSpacing: '0.03em',
              whiteSpace: 'nowrap',
              cursor: 'default',
              padding: '4px 8px',
            }}>
              {label}
            </span>
            {i < arr.length - 1 && (
              <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: 12, userSelect: 'none' }}>|</span>
            )}
          </div>
        ))}
      </div>

      {/* Circuit trace right */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'stretch' }}>
        <GlowTrace width="100%" dotColor="rgba(41,98,255,0.5)" color="rgba(41,98,255,0.3)" />
        <GlowTrace width="100%" dotColor="rgba(255,107,26,0.4)" color="rgba(255,107,26,0.2)" />
      </div>

      {/* Far-right: share bento tile */}
      <BentoTile onClick={handleShare} label="Share">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(255,255,255,0.75)">
          <path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z" />
        </svg>
      </BentoTile>

    </div>
  );
}
