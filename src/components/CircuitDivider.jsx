import { useState } from 'react';
import { HeroBottomActionStrip } from './SculptedBentoFrame';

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
  Thin adapter: App passes onShowreel; HeroBottomActionStrip wants
  onToggleLike / onShare / onOpenReel — we wire them here.
*/
export default function CircuitDivider({ onShowreel }) {
  const [liked, setLiked] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) await navigator.share({ title: 'SPIKEY® Portfolio', url: location.href });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); toast('LINK COPIED ✓'); }
    } catch {}
  };

  return (
    <div style={{ margin: '24px 0 16px' }}>
      <HeroBottomActionStrip
        liked={liked}
        onToggleLike={() => setLiked(l => !l)}
        onShare={handleShare}
        onOpenReel={onShowreel}
      />
    </div>
  );
}
