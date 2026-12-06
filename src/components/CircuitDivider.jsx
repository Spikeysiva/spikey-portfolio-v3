import { useState } from 'react';

function toast(msg) {
  const el = document.createElement('div');
  el.textContent = msg;
  Object.assign(el.style, {
    position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
    background: '#1C1E10', color: '#D6E814',
    fontFamily: "'JetBrains Mono',monospace", fontSize: '.72rem', letterSpacing: '.1em',
    padding: '10px 20px', borderRadius: '12px', border: '1px solid #4E521C',
    zIndex: 9999, boxShadow: '0 8px 24px rgba(0,0,0,.5)',
  });
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

function CircuitLine() {
  return (
    <div className="flex-1 relative flex items-center justify-center" style={{ height: 1, background: 'rgba(234,184,22,.35)' }}>
      <div className="absolute rounded-full" style={{
        width: 14, height: 14, background: '#EFE8C8',
        boxShadow: '0 0 12px rgba(239,232,200,.7)',
        marginTop: -28,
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

  return (
    <div className="flex items-center justify-between gap-0 my-9">

      {/* Like button */}
      <button
        onClick={() => setLiked(l => !l)}
        className="circuit-btn"
        style={{ color: liked ? '#FF1E8E' : '#111209' }}
        aria-label="Like"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill={liked ? '#FF1E8E' : 'currentColor'} style={{ transition: 'fill .2s' }}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>

      <CircuitLine />

      {/* Clapperboard / showreel trigger */}
      <button
        onClick={onShowreel}
        title="Play Studio Showreel"
        className="transition-transform duration-200 hover:scale-110"
        style={{
          background: '#14150B', border: '2px solid #EAB816', borderRadius: 14,
          padding: '8px 14px', cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(0,0,0,.5)',
        }}
        aria-label="Play showreel"
      >
        <svg width="42" height="38" viewBox="0 0 48 44" fill="none">
          <rect x="4" y="16" width="40" height="24" rx="4" fill="#14150B" stroke="#EAB816" strokeWidth="3"/>
          <path d="M4 14L42 5L44 12L6 21L4 14Z" fill="#EAB816"/>
          <polygon points="21,22 21,34 31,28" fill="#EAB816"/>
        </svg>
      </button>

      <CircuitLine />

      {/* Share button */}
      <button onClick={handleShare} className="circuit-btn" aria-label="Share">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/>
        </svg>
      </button>
    </div>
  );
}
