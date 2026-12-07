import { useState, useRef, useEffect, useCallback } from 'react';

/*
  Lower action/connector strip — sits immediately below the hero bento card.

  Props:
    onShowreel  — opens showreel modal (passed from App)
    activeMode  — current Design|Edit|Create|Brand pill mode (from App via HeroPortal)
*/

/* ── mode → glow colour mapping ──────────────────────── */
const modeColour = {
  Design:  '#FF6B1A',   // warm orange
  Brand:   '#FF6B1A',   // warm orange
  Edit:    '#2962FF',   // cobalt
  Create:  '#2962FF',   // cobalt
};

/* ── Circuit connector line with glowing nodes ───────── */
function ConnectorLine({ glowColour }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: 6 }}>
      {/* Inner dot */}
      <div style={{
        width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
        background: glowColour,
        boxShadow: `0 0 10px ${glowColour}, 0 0 20px ${glowColour}66`,
        transition: 'background .4s, box-shadow .4s',
      }} />
      {/* Dashed line */}
      <svg style={{ flex: 1, minWidth: 0, height: 2, display: 'block' }}>
        <line
          x1="0" y1="1" x2="100%" y2="1"
          stroke={glowColour} strokeWidth="1.2"
          strokeDasharray="6 4" strokeOpacity="0.5"
          style={{ transition: 'stroke .4s' }}
        />
      </svg>
      {/* Outer dot */}
      <div style={{
        width: 5, height: 5, borderRadius: '50%', flexShrink: 0,
        background: glowColour,
        boxShadow: `0 0 7px ${glowColour}`,
        transition: 'background .4s, box-shadow .4s',
      }} />
    </div>
  );
}

/* ── Cobalt square action tile ────────────────────────── */
function ActionTile({ onClick, label, children, active = false }) {
  const BASE = '0 0 20px rgba(41,98,255,.32), 0 6px 18px rgba(0,0,0,.5)';
  const ACT  = '0 0 24px rgba(255,107,26,.55), 0 6px 18px rgba(0,0,0,.5)';
  const HOV  = '0 0 32px rgba(41,98,255,.58), 0 8px 22px rgba(0,0,0,.5)';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      style={{
        position: 'relative',
        width: 52, height: 52, borderRadius: 14, flexShrink: 0,
        background: active
          ? 'linear-gradient(145deg,#7a3010 0%,#3d1800 100%)'
          : 'linear-gradient(145deg,#1a2a6e 0%,#0d184a 100%)',
        border: `1.5px solid ${active ? 'rgba(255,107,26,.6)' : 'rgba(41,98,255,.5)'}`,
        boxShadow: active ? ACT : BASE,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        transition: 'transform .2s, box-shadow .2s, background .3s, border-color .3s',
        overflow: 'visible',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.transform = 'translateY(-3px) scale(1.07)'; e.currentTarget.style.boxShadow = HOV; }}}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = active ? ACT : BASE; }}}
    >
      {children}
    </button>
  );
}

/* ── Floating +1 micro-badge ──────────────────────────── */
function PlusBadge({ show }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: -8, right: -8,
        fontSize: 10,
        fontFamily: 'monospace',
        fontWeight: 700,
        color: '#0A0B10',
        background: '#FF6B1A',
        borderRadius: 999,
        padding: '1px 5px',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        boxShadow: '0 0 10px rgba(255,107,26,.6)',
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(-4px) scale(1)' : 'translateY(0px) scale(0.6)',
        transition: 'opacity .3s, transform .3s',
        zIndex: 20,
      }}
    >
      +1
    </span>
  );
}

/* ── Inline React micro-toast ─────────────────────────── */
function MicroToast({ msg, anchorRef }) {
  const [pos, setPos] = useState({ bottom: 60, left: 0 });

  useEffect(() => {
    if (anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      // position above the button, centered
      setPos({
        top: rect.top + window.scrollY - 46,
        left: rect.left + window.scrollX + rect.width / 2,
      });
    }
  }, [anchorRef]);

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'absolute',
        bottom: 62, left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999,
        background: 'rgba(10,13,22,0.95)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(41,98,255,.4)',
        borderRadius: 10,
        padding: '6px 14px',
        fontFamily: "'JetBrains Mono',monospace",
        fontSize: 11,
        letterSpacing: '.08em',
        color: '#B4E0FF',
        boxShadow: '0 0 20px rgba(41,98,255,.2), 0 8px 24px rgba(0,0,0,.7)',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        animation: 'toastFadeIn .18s ease',
      }}
    >
      🔗 Link copied!
    </div>
  );
}

export default function CircuitDivider({ onShowreel, activeMode = 'Design' }) {
  const [liked,       setLiked]      = useState(false);
  const [showBadge,   setShowBadge]  = useState(false);
  const [showToast,   setShowToast]  = useState(false);
  const toastTimerRef = useRef(null);
  const shareRef      = useRef(null);
  const badgeTimerRef = useRef(null);

  const glowC = modeColour[activeMode] ?? '#2962FF';

  /* Like with floating +1 badge */
  const handleLike = useCallback(() => {
    setLiked(l => !l);
    setShowBadge(true);
    if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
    badgeTimerRef.current = setTimeout(() => setShowBadge(false), 1200);
  }, []);

  /* Share: clipboard + inline React toast */
  const handleShare = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // fallback: navigator.share if available
      try { await navigator.share({ title: 'SPIKEY® Portfolio', url: window.location.href }); } catch {}
    }
    setShowToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setShowToast(false), 2000);
  }, []);

  /* Cleanup timers on unmount */
  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
  }, []);

  return (
    <>
      {/* Inject keyframe for toast fade-in once */}
      <style>{`@keyframes toastFadeIn{from{opacity:0;transform:translateX(-50%) translateY(6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}`}</style>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        margin: '10px 0 20px',
        padding: '0 4px',
      }}>

        {/* ── Left: heart tile ── */}
        <ActionTile onClick={handleLike} label="Like portfolio" active={liked}>
          <svg width="22" height="22" viewBox="0 0 24 24"
            fill={liked ? '#FF6B1A' : 'rgba(255,255,255,.75)'}
            style={{ transition: 'fill .25s, filter .25s', filter: liked ? 'drop-shadow(0 0 5px #FF6B1A)' : 'none' }}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <PlusBadge show={showBadge} />
        </ActionTile>

        {/* ── Left connector ── */}
        <ConnectorLine glowColour={glowC} />

        {/* ── Center: clapperboard ── */}
        <div style={{
          flexShrink: 0,
          background: 'rgba(8,10,20,.95)',
          backdropFilter: 'blur(10px)',
          border: `1.5px solid ${glowC}`,
          borderRadius: 18,
          padding: '7px 12px',
          transition: 'border-color .4s',
          boxShadow: `0 0 20px ${glowC}44, 0 8px 28px rgba(0,0,0,.6)`,
        }}>
          <button
            type="button"
            onClick={onShowreel}
            aria-label="Play showreel"
            title="Play Studio Showreel"
            style={{
              display: 'block', cursor: 'pointer',
              background: 'rgba(255,107,26,.07)',
              border: `1.5px solid ${glowC}99`,
              borderRadius: 13, padding: '7px 12px',
              transition: 'background .2s, box-shadow .2s, border-color .4s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,107,26,.18)'; e.currentTarget.style.boxShadow = '0 0 18px rgba(255,107,26,.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,107,26,.07)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <svg width="40" height="36" viewBox="0 0 48 44" fill="none">
              <rect x="4" y="15" width="40" height="24" rx="4"
                fill="rgba(10,13,22,.9)" stroke={glowC} strokeWidth="2.2"
                style={{ transition: 'stroke .4s' }}/>
              <path d="M4 13L42 4L44 11L6 20L4 13Z" fill={glowC} opacity=".9"
                style={{ transition: 'fill .4s' }}/>
              <polygon points="21,21 21,33 32,27" fill="#FF6B1A"/>
            </svg>
          </button>
        </div>

        {/* ── Right connector ── */}
        <ConnectorLine glowColour={glowC} />

        {/* ── Right: share tile with toast ── */}
        <div style={{ position: 'relative', flexShrink: 0 }} ref={shareRef}>
          {showToast && <MicroToast msg="Link copied!" anchorRef={shareRef} />}
          <ActionTile onClick={handleShare} label="Share portfolio">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,.8)">
              <path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/>
            </svg>
          </ActionTile>
        </div>

      </div>
    </>
  );
}
