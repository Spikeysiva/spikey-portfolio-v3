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

/*
  Glowing circuit connector line with dot nodes at both ends.
  Width is set by parent flex — pass a fixed px value or use in a flex container.
*/
function ConnectorLine({ color = 'rgba(41,98,255,0.35)', dotColor = 'rgba(41,98,255,0.65)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, flex: 1 }}>
      <div style={{
        width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
        background: dotColor,
        boxShadow: `0 0 10px ${dotColor}, 0 0 20px ${dotColor}`,
      }} />
      <div style={{ flex: 1, height: 1.5, background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`, borderRadius: 2 }} />
      <svg style={{ flex: 2, minWidth: 0, height: 2, display: 'block' }}>
        <line x1="0" y1="1" x2="100%" y2="1" stroke={color} strokeWidth="1.2" strokeDasharray="6 4" />
      </svg>
      <div style={{ flex: 1, height: 1.5, background: `linear-gradient(90deg, transparent 0%, ${color} 100%)`, borderRadius: 2 }} />
      <div style={{
        width: 5, height: 5, borderRadius: '50%', flexShrink: 0,
        background: dotColor,
        boxShadow: `0 0 7px ${dotColor}`,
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

  /* Sculpted cobalt-blue rounded-square button tile */
  const ActionTile = ({ onClick, label, children }) => (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        width: 58, height: 58, borderRadius: 15, flexShrink: 0,
        background: 'linear-gradient(145deg,#1a2a6e 0%,#0d184a 100%)',
        border: '1.5px solid rgba(41,98,255,0.5)',
        boxShadow: '0 0 24px rgba(41,98,255,0.35),0 6px 20px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        transition: 'transform 0.2s,box-shadow 0.2s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px) scale(1.07)';
        e.currentTarget.style.boxShadow = '0 0 36px rgba(41,98,255,0.6),0 10px 28px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.1)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '0 0 24px rgba(41,98,255,0.35),0 6px 20px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.08)';
      }}
    >
      {children}
    </button>
  );

  return (
    /*
      Sculpted horizontal connector / action strip.
      Left: cobalt rounded-square tile (heart).
      Center: dark notch housing with clapperboard + glowing circuit lines.
      Right: cobalt rounded-square tile (share).
    */
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      margin: '28px 0 20px',
      padding: '8px 4px',
    }}>

      {/* Left heart tile */}
      <ActionTile onClick={() => setLiked(l => !l)} label="Like">
        <svg width="24" height="24" viewBox="0 0 24 24"
          fill={liked ? '#FF1E8E' : 'rgba(255,255,255,0.75)'}
          style={{ transition: 'fill 0.2s,filter 0.2s', filter: liked ? 'drop-shadow(0 0 6px #FF1E8E)' : 'none' }}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </ActionTile>

      {/* Left circuit connector */}
      <ConnectorLine color="rgba(41,98,255,0.3)" dotColor="rgba(41,98,255,0.6)" />

      {/* Center sculpted notch housing — clapperboard */}
      <div style={{
        flexShrink: 0,
        background: 'rgba(8,10,20,0.95)',
        backdropFilter: 'blur(10px)',
        border: '1.5px solid rgba(41,98,255,0.4)',
        borderRadius: 18,
        padding: '8px 14px',
        boxShadow: '0 0 24px rgba(41,98,255,0.2),0 8px 28px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.05)',
      }}>
        <button
          onClick={onShowreel}
          aria-label="Play showreel"
          title="Play Studio Showreel"
          style={{
            background: 'rgba(255,107,26,0.07)',
            border: '1.5px solid rgba(255,107,26,0.5)',
            borderRadius: 13, padding: '7px 12px',
            cursor: 'pointer', display: 'block',
            transition: 'background 0.2s,box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,107,26,0.18)'; e.currentTarget.style.boxShadow = '0 0 18px rgba(255,107,26,0.4)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,107,26,0.07)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <svg width="40" height="36" viewBox="0 0 48 44" fill="none">
            {/* Body */}
            <rect x="4" y="15" width="40" height="24" rx="4"
              fill="rgba(10,13,22,0.9)" stroke="#2962FF" strokeWidth="2" />
            {/* Clapper top */}
            <path d="M4 13L42 4L44 11L6 20L4 13Z" fill="#2962FF" opacity="0.9" />
            {/* Play triangle */}
            <polygon points="21,21 21,33 32,27" fill="#FF6B1A" />
          </svg>
        </button>
      </div>

      {/* Right circuit connector */}
      <ConnectorLine color="rgba(41,98,255,0.3)" dotColor="rgba(41,98,255,0.6)" />

      {/* Right share tile */}
      <ActionTile onClick={handleShare} label="Share">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="rgba(255,255,255,0.78)">
          <path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z" />
        </svg>
      </ActionTile>

    </div>
  );
}
