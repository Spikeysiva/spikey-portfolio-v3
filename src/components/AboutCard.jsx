import PixelAvatar from './svgs/PixelAvatar';

export default function AboutCard() {
  return (
    <section id="about" style={{ position: 'relative', marginTop: 32 }}>

      {/* Floating "ABOUT ME" tab */}
      <div style={{
        position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)',
        background: '#F3ECDA', color: '#101218',
        padding: '5px 24px',
        borderRadius: '12px 12px 0 0',
        fontFamily: "'Space Grotesk',sans-serif",
        fontSize: '.72rem', fontWeight: 800, letterSpacing: '.1em',
        display: 'flex', alignItems: 'center', gap: 8, zIndex: 3,
        boxShadow: '0 -4px 16px rgba(0,0,0,.25)',
        whiteSpace: 'nowrap',
      }}>
        <span style={{ color: '#FF6B1A', fontSize: 10 }}>♦</span>
        ABOUT ME
        <span style={{ color: '#2962FF', fontSize: 10 }}>♦</span>
      </div>

      {/* Cream footer bento card */}
      <div style={{
        background: 'linear-gradient(135deg, #F8F3E6 0%, #EFE8D4 100%)',
        color: '#101218',
        borderRadius: 28,
        padding: '32px 32px 32px 36px',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'center',
        gap: 28,
        boxShadow: '0 24px 60px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,0.8)',
        position: 'relative',
        border: '1px solid rgba(255,255,255,0.6)',
      }}>
        {/* Orange left accent bar */}
        <div aria-hidden="true" style={{
          position: 'absolute', left: -12, top: 14, bottom: 14, width: 24,
          background: 'linear-gradient(180deg,#FF6B1A 0%,#CC5514 100%)',
          borderRadius: 16, zIndex: 0,
          boxShadow: '-4px 0 16px rgba(255,107,26,0.3)',
        }} />

        {/* 8-bit pixel avatar with cobalt aura */}
        <div style={{
          width: 112, height: 112, borderRadius: 20,
          background: 'linear-gradient(145deg,#1A1D28 0%,#0f1220 100%)',
          border: '3px solid #2962FF',
          boxShadow: '0 0 24px rgba(41,98,255,.45), 0 8px 24px rgba(0,0,0,.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', imageRendering: 'pixelated', flexShrink: 0,
          position: 'relative', zIndex: 1,
        }}>
          <PixelAvatar size={100} />
        </div>

        {/* Bio */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
            fontWeight: 900,
            color: '#0A0C14',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: 10,
          }}>
            SPIKEY SIVA
          </h2>
          <p style={{
            fontSize: '.83rem', lineHeight: 1.65,
            color: 'rgba(16,18,24,0.72)',
            fontWeight: 500, maxWidth: '54ch',
            fontFamily: "'Space Grotesk',sans-serif",
          }}>
            A Graphic Designer and Visual Creator from Chennai, India.
            I design visuals, edit videos and build digital experiences that tell a story.
          </p>
          <p style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: '.6rem', color: 'rgba(16,18,24,.38)',
            letterSpacing: '.06em', marginTop: 10, textTransform: 'uppercase',
          }}>
            DESIGN_02.EXE — CHENNAI / REMOTE — EST. 2021
          </p>
        </div>

        {/* Role badge pill */}
        <div style={{
          border: '1.5px solid rgba(41,98,255,.28)',
          borderRadius: 18, padding: '14px 20px',
          fontFamily: "'Space Grotesk',sans-serif",
          fontSize: '.8rem', fontWeight: 700, lineHeight: 1.75,
          color: '#0A0C14',
          background: 'rgba(255,255,255,0.5)',
          flexShrink: 0,
          position: 'relative', zIndex: 1,
          boxShadow: '0 4px 16px rgba(0,0,0,.08)',
        }}>
          {['Creative', 'Designer', '& Visual Creator'].map(r => (
            <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: '#FF6B1A', fontSize: 11 }}>•</span>
              {r}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
