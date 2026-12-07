import { useState, useRef, useEffect } from 'react';

/* ── keyframes ─────────────────────────────────────────── */
const KF = `
@keyframes abPillGlow {
  0%,100% { box-shadow: 0 0 10px currentColor; }
  50%      { box-shadow: 0 0 24px currentColor, 0 0 40px currentColor; }
}
@keyframes abFadeSlide {
  from { opacity:0; transform:translateY(-6px) scale(.97); }
  to   { opacity:1; transform:translateY(0)    scale(1); }
}
@keyframes abSparkle {
  0%,100% { opacity:.4; transform:scale(1); }
  50%     { opacity:1;  transform:scale(1.3); }
}
`;

/* ── pill colours ──────────────────────────────────────── */
const PILLS = {
  spikey: {
    bg: '#FF6B1A', text: '#0E1015',
    hoverBg: '#FF8533', shadow: 'rgba(255,107,26,.55)',
  },
  visual: {
    bg: '#2962FF', text: '#FFFFFF',
    hoverBg: '#448AFF', shadow: 'rgba(41,98,255,.55)',
  },
  illustrator: {
    bg: '#F5F0E1', text: '#0E1015',
    hoverBg: '#FFD97A', shadow: 'rgba(245,240,225,.45)',
  },
  motion: {
    bg: '#FF6B1A', text: '#0E1015',
    hoverBg: '#FF8533', shadow: 'rgba(255,107,26,.55)',
  },
};

const ROLE_DETAIL = {
  visual:      'Brand identities · Logo systems · Visual storytelling',
  illustrator: 'Character design · Editorial art · Concept illustration',
  motion:      '2D animation · Video editing · Kinetic typography',
};

/* ── reusable interactive pill ────────────────────────── */
function Pill({ id, label, active, onClick, colours, big = false }) {
  const [hovered, setHovered] = useState(false);
  const on = active === id;
  const c  = colours[id];
  return (
    <button
      type="button"
      onClick={() => onClick(id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display:        'inline-flex',
        alignItems:     'center',
        gap:            6,
        padding:        big ? '0.17em 0.55em' : '0.11em 0.42em',
        borderRadius:   999,
        border:         `2px solid ${on ? c.bg : 'transparent'}`,
        background:     hovered || on ? c.hoverBg : c.bg,
        color:          c.text,
        fontFamily:     "'Anton', 'Space Grotesk', sans-serif",
        fontWeight:     700,
        fontSize:       'inherit',
        letterSpacing:  '0.04em',
        cursor:         'pointer',
        userSelect:     'none',
        transform:      on ? 'scale(1.07)' : hovered ? 'scale(1.04)' : 'scale(1)',
        boxShadow:      on
          ? `0 0 0 3px ${c.shadow}, 0 0 20px ${c.shadow}`
          : hovered
          ? `0 4px 20px ${c.shadow}`
          : `0 2px 10px ${c.shadow}`,
        transition:     'all .2s cubic-bezier(.34,1.56,.64,1)',
        whiteSpace:     'nowrap',
        lineHeight:     1,
      }}
      aria-pressed={on}
    >
      {label}
    </button>
  );
}

/* ── sparkle dash accent ───────────────────────────────── */
function Sparks() {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        verticalAlign: 'middle', margin: '0 8px',
      }}
    >
      {['#FF6B1A','#2962FF','#FF6B1A'].map((c, i) => (
        <span key={i} style={{
          display: 'inline-block', width: 18, height: 2,
          borderRadius: 2, background: c, opacity: .7,
          animation: `abSparkle ${1.2 + i * .3}s ease-in-out infinite`,
          animationDelay: `${i * .15}s`,
        }} />
      ))}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════ */
export default function AboutCard({ onContact }) {
  const [activePill, setActivePill]   = useState(null);
  const [showBio,    setShowBio]      = useState(false);
  const detailRef = useRef(null);

  /* Close bio tooltip on outside click */
  useEffect(() => {
    const h = e => {
      if (detailRef.current && !detailRef.current.contains(e.target)) {
        setShowBio(false);
      }
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const toggleRole = id => setActivePill(a => a === id ? null : id);

  const handleLetsChatClick = () => {
    if (onContact) {
      onContact();
    } else {
      const el = document.querySelector('#contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  /* shared text style */
  const TS = {
    fontFamily: "'Anton', 'Space Grotesk', sans-serif",
    fontWeight: 700,
    letterSpacing: '0.03em',
    lineHeight: 1.1,
    color: '#F5F0E1',
  };

  return (
    <section id="about" className="relative mt-7">
      <style>{KF}</style>

      {/* Glass-bento container — badge straddles top border */}
      <div
        className="rounded-[18px] px-4 sm:px-6 pt-6 pb-4 overflow-visible"
        style={{
          background:         'rgba(14,17,27,.72)',
          backdropFilter:     'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border:             '1px solid rgba(255,255,255,.08)',
          boxShadow: [
            'inset 8px 0 50px rgba(255,107,26,.06)',
            'inset -8px 0 50px rgba(41,98,255,.06)',
            'inset 0 1px 0 rgba(255,255,255,.05)',
            '0 20px 60px rgba(0,0,0,.55)',
          ].join(', '),
        }}
      >

        {/* ── Top badge — straddles the top border edge ── */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1 text-[0.65rem] tracking-widest uppercase font-extrabold whitespace-nowrap"
            style={{
              background: 'rgba(255,255,255,.06)',
              border: '1px solid rgba(255,255,255,.12)',
              color: '#F5F0E1',
            }}
          >
            <span style={{ color: '#FF6B1A' }}>♦</span>
            ABOUT ME
            <span style={{ color: '#2962FF' }}>♦</span>
          </span>
        </div>

        {/* ── Typography block ───────────────────────── */}
        <div
          className="flex flex-col items-center gap-1.5 text-center"
          style={{ fontSize: 'clamp(0.82rem, 2vw, 1.3rem)' }}
        >

          {/* LINE 1: HEY! I'M [SPIKEY], A */}
          <div
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
            style={TS}
          >
            <span>HEY! I'M</span>

            {/* SPIKEY pill + bio tooltip */}
            <span ref={detailRef} className="relative inline-flex flex-col items-center">
              <Pill
                id="spikey"
                label="→ SPIKEY"
                active={showBio ? 'spikey' : null}
                onClick={() => setShowBio(s => !s)}
                colours={PILLS}
              />

              {/* Bio tooltip */}
              {showBio && (
                <div
                  className="absolute left-1/2 z-30 w-72 sm:w-80 rounded-2xl px-5 py-4 text-left"
                  style={{
                    top: 'calc(100% + 10px)',
                    transform: 'translateX(-50%)',
                    background: 'rgba(10,13,22,.97)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,107,26,.4)',
                    boxShadow: '0 0 24px rgba(255,107,26,.2), 0 16px 40px rgba(0,0,0,.7)',
                    animation: 'abFadeSlide .18s ease both',
                  }}
                  role="tooltip"
                >
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontWeight: 500,
                      color: 'rgba(245,240,225,.88)',
                      fontSize: '0.82rem',
                    }}
                  >
                    Creative Designer &amp; Visual Creator from Chennai, India
                    — crafting brand identities, 2D animations, and visual stories.
                  </p>
                </div>
              )}
            </span>

            <span>, A</span>
          </div>

          {/* LINE 2: role pills — nowrap on md+, wraps on mobile */}
          <div
            className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 gap-y-1"
            style={TS}
          >
            <Pill id="visual"      label="→ VISUAL ARTIST"  active={activePill} onClick={toggleRole} colours={PILLS} />
            <span style={{ color: 'rgba(245,240,225,.5)', fontSize: '.8em' }}>&amp;</span>
            <Pill id="illustrator" label="→ ILLUSTRATOR"    active={activePill} onClick={toggleRole} colours={PILLS} />
            <span style={{ color: 'rgba(245,240,225,.5)', fontSize: '.8em' }}>&amp;</span>
            <Pill id="motion"      label="→ MOTION DESIGNER" active={activePill} onClick={toggleRole} colours={PILLS} />
          </div>

          {/* Role detail highlight — in-place, no nav */}
          <div
            className="min-h-[1.6em] text-center"
            aria-live="polite"
          >
            {activePill && activePill !== 'spikey' && (
              <p
                className="text-sm font-semibold tracking-wide"
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  color: activePill === 'illustrator' ? '#FFD97A' : '#FF8533',
                  animation: 'abFadeSlide .18s ease both',
                  fontSize: 'clamp(.75rem, 1.8vw, .9rem)',
                }}
              >
                {ROLE_DETAIL[activePill]}
              </p>
            )}
          </div>

          {/* LINE 3: CTA with spark accents */}
          <div
            className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 mt-0.5"
            style={TS}
          >
            <Sparks />
            <span>GOT A PROJECT IN MIND?</span>
            <Pill
              id="chat"
              label="LET'S CHAT →"
              active={null}
              onClick={handleLetsChatClick}
              colours={{
                chat: {
                  bg: '#FF6B1A', text: '#0E1015',
                  hoverBg: '#FF8533', shadow: 'rgba(255,107,26,.6)',
                },
              }}
              big
            />
            <Sparks />
          </div>

        </div>
      </div>
    </section>
  );
}
