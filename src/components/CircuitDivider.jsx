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

function CircuitLine() {
  return (
    <div style={{
      flex: 1, height: 1,
      background: 'rgba(255,107,26,.2)',
      position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        width: 12, height: 12, borderRadius: '50%',
        background: '#F3ECDA',
        boxShadow: '0 0 10px rgba(243,236,218,.5)',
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

  const btnStyle = {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: 14, cursor: 'pointer',
    width: 52, height: 52,
    background: '#FF6B1A',
    border: '3px solid rgba(255,107,26,.3)',
    color: '#101218',
    boxShadow: '0 6px 18px rgba(255,107,26,.3)',
    transition: 'transform .2s,background .2s',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 0, margin: '38px 0 24px' }}>

      {/* Like */}
      <button
        onClick={() => setLiked(l => !l)}
        aria-label="Like"
        style={{ ...btnStyle, color: liked ? '#FF1E8E' : '#101218' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)'; e.currentTarget.style.background = '#FF8533'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = '#FF6B1A'; }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24"
          fill={liked ? '#FF1E8E' : 'currentColor'}
          style={{ transition: 'fill .2s' }}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>

      <CircuitLine />

      {/* Clapperboard / showreel */}
      <button
        onClick={onShowreel}
        aria-label="Play showreel"
        title="Play Studio Showreel"
        style={{
          background: '#101218', border: '2px solid #FF6B1A',
          borderRadius: 14, padding: '8px 14px', cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(0,0,0,.5)',
          transition: 'transform .2s,box-shadow .2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(255,107,26,.4)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,.5)'; }}
      >
        <svg width="42" height="38" viewBox="0 0 48 44" fill="none">
          <rect x="4" y="16" width="40" height="24" rx="4" fill="#101218" stroke="#FF6B1A" strokeWidth="3"/>
          <path d="M4 14L42 5L44 12L6 21L4 14Z" fill="#FF6B1A"/>
          <polygon points="21,22 21,34 31,28" fill="#FF6B1A"/>
        </svg>
      </button>

      <CircuitLine />

      {/* Share */}
      <button
        onClick={handleShare}
        aria-label="Share"
        style={btnStyle}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)'; e.currentTarget.style.background = '#FF8533'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = '#FF6B1A'; }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/>
        </svg>
      </button>
    </div>
  );
}
