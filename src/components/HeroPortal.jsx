import PurpleMonster from './svgs/PurpleMonster';
import PixelGhost    from './svgs/PixelGhost';
import PixelAvatar   from './svgs/PixelAvatar';

export default function HeroPortal({ onShowreel }) {
  return (
    <section id="home" style={{ position: 'relative', marginTop: 28 }}>
      <div style={{
        position: 'relative',
        background: 'linear-gradient(155deg,#1A1D28 0%,#141720 42%,#0E1015 100%)',
        border: '1.5px solid rgba(41,98,255,.25)',
        borderRadius: 34,
        padding: 'clamp(28px,5vw,36px) clamp(40px,6vw,48px) 56px',
        boxShadow: '0 24px 60px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.06)',
      }}>

        {/* Ambient flares */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, borderRadius: 34, pointerEvents: 'none',
          background: 'radial-gradient(circle at 0% 50%,rgba(255,107,26,.22) 0%,transparent 50%)',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, borderRadius: 34, pointerEvents: 'none',
          background: 'radial-gradient(circle at 100% 50%,rgba(41,98,255,.18) 0%,transparent 50%)',
        }} />

        {/* Capsule sidebars — orange left, blue right */}
        <div className="hide-mobile" aria-hidden="true" style={{
          position: 'absolute', top: '50%', transform: 'translateY(-50%)',
          left: 16, width: 14, height: 140, borderRadius: 999,
          background: 'linear-gradient(180deg,#FF8533 0%,#CC5514 100%)',
          boxShadow: '0 0 18px rgba(255,107,26,.4)', zIndex: 1,
        }} />
        <div className="hide-mobile" aria-hidden="true" style={{
          position: 'absolute', top: '50%', transform: 'translateY(-50%)',
          right: 16, width: 14, height: 140, borderRadius: 999,
          background: 'linear-gradient(180deg,#448AFF 0%,#1A3FCC 100%)',
          boxShadow: '0 0 18px rgba(41,98,255,.4)', zIndex: 1,
        }} />

        {/* 3-col grid */}
        <div
          className="hero-3col"
          style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'start', gap: 16, position: 'relative', zIndex: 2 }}
        >

          {/* LEFT — hanging tag + loading bar + pixel avatar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingLeft: 22, gap: 16 }}>

            {/* Hanging key-tag */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: -44 }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%',
                border: '1.5px solid rgba(41,98,255,.4)',
                background: '#0E1015', marginTop: 26,
              }} />
              <div style={{
                width: 54, height: 78, background: '#101218', borderRadius: 14,
                transform: 'rotate(26deg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative',
                boxShadow: '0 12px 24px rgba(0,0,0,.6)',
                border: '1px solid rgba(255,107,26,.2)',
              }}>
                <div style={{
                  position: 'absolute', top: -26, left: '50%', transform: 'translateX(-50%)',
                  width: 18, height: 38, border: '4px solid rgba(243,236,218,.7)', borderRadius: 999,
                }} />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF6B1A">
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"/>
                </svg>
              </div>
            </div>

            {/* Loading bar */}
            <div>
              <div style={{
                width: 132, height: 14,
                border: '1.5px solid rgba(243,236,218,.25)',
                borderRadius: 999, padding: 2,
                display: 'flex', gap: 2,
                background: 'rgba(0,0,0,.4)',
              }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="load-seg" />
                ))}
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i + 6} style={{
                    flex: 1, background: 'transparent',
                    border: '1px solid rgba(255,255,255,.1)', borderRadius: 2,
                  }} />
                ))}
              </div>
              <p style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '.72rem', letterSpacing: '.14em',
                color: 'rgba(243,236,218,.55)', marginTop: 5, textAlign: 'center',
              }}>LOADING...</p>
            </div>

            {/* Pixel avatar — orange aura */}
            <div style={{
              width: 72, height: 72, borderRadius: 14,
              background: '#1A1D28',
              border: '3px solid #FF6B1A',
              boxShadow: '0 0 0 3px #FF6B1A,0 0 20px rgba(255,107,26,.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'hidden', imageRendering: 'pixelated',
            }}>
              <PixelAvatar size={68} />
            </div>
          </div>

          {/* CENTER — purple monster in lime portal */}
          <div style={{ position: 'relative' }}>
            {/* Comic burst lines — orange */}
            <svg style={{ position: 'absolute', top: 4, right: -28, width: 46, height: 46 }}
              viewBox="0 0 50 50" fill="none" aria-hidden="true">
              <line x1="6"  y1="14" x2="22" y2="4"  stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round"/>
              <line x1="12" y1="24" x2="36" y2="18" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round"/>
              <line x1="14" y1="34" x2="32" y2="38" stroke="#FF6B1A" strokeWidth="4" strokeLinecap="round"/>
            </svg>

            {/* Lime circle portal */}
            <div style={{
              width: 210, height: 210, marginTop: -12, borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 35%,#E4F71E 0%,#BFD10C 100%)',
              border: '4px solid #101218',
              boxShadow: '0 0 0 3px rgba(255,107,26,.3),0 16px 35px rgba(0,0,0,.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              overflow: 'visible',
            }}>
              <div className="mascot-float">
                <PurpleMonster size={196} />
              </div>
            </div>
          </div>

          {/* RIGHT — studio text + pixel ghost */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', paddingRight: 22, gap: 20 }}>
            {/* TYPO FIX: "from" lowercase */}
            <p style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: '.78rem', lineHeight: 1.45,
              color: 'rgba(243,236,218,.85)', textAlign: 'left',
            }}>
              Creative<br />Design Studio<br />from Chennai, India.
            </p>
            <div className="ghost-float" style={{ marginRight: 14 }}>
              <PixelGhost size={62} />
            </div>
          </div>
        </div>

        {/* Title block */}
        <div style={{ textAlign: 'center', marginTop: -8, position: 'relative', zIndex: 3 }}>
          <h1 style={{
            fontFamily: "'Silkscreen',monospace",
            fontSize: 'clamp(3rem,8.5vw,5.4rem)',
            lineHeight: .95, letterSpacing: '-.04em',
            color: '#F3ECDA',
            textShadow: '0 6px 24px rgba(0,0,0,.7)',
            display: 'inline-flex', alignItems: 'flex-start',
          }}>
            SPIKEY
            <sup style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '1.2rem', fontWeight: 700,
              marginLeft: 4, marginTop: 8, color: '#FF6B1A',
            }}>®</sup>
          </h1>
          <div style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: 'clamp(.85rem,2vw,1.1rem)',
            letterSpacing: '.3em', color: 'rgba(243,236,218,.65)',
            marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          }}>
            CREATIVE PORTFOLIO <span style={{ color: '#FF6B1A', letterSpacing: 0 }}>↗</span>
          </div>
          <p style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: '.76rem', color: '#8A95A8', marginTop: 10,
          }}>
            Graphic Design • Video Editing • 2D Animation • Branding • Visual Storytelling
          </p>
        </div>

        {/* Bottom pill tab — orange */}
        <div style={{
          position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)',
          background: 'linear-gradient(90deg,#FF6B1A 0%,#FF8533 100%)',
          color: '#101218', borderRadius: 999,
          padding: '10px 32px', fontWeight: 700, fontSize: '.92rem',
          display: 'flex', alignItems: 'center', gap: 16,
          boxShadow: '0 10px 25px rgba(255,107,26,.35)',
          whiteSpace: 'nowrap', zIndex: 10,
          fontFamily: "'Space Grotesk',sans-serif",
        }}>
          {['Design','Edit','Create','Brand'].map((t, i) => (
            <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              {i > 0 && <span style={{ opacity: .4, fontWeight: 400 }}>|</span>}
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
