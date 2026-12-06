import PixelAvatar from './svgs/PixelAvatar';

export default function AboutCard() {
  return (
    <section id="about" style={{ position: 'relative', marginTop: 36 }}>

      {/* Protruding tab — cream on dark */}
      <div style={{
        position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)',
        background: '#F3ECDA', color: '#101218',
        padding: '5px 22px',
        borderTopLeftRadius: 14, borderTopRightRadius: 14,
        fontFamily: "'Space Grotesk',sans-serif",
        fontSize: '.74rem', fontWeight: 800, letterSpacing: '.08em',
        display: 'flex', alignItems: 'center', gap: 6, zIndex: 3,
        boxShadow: '0 -4px 12px rgba(0,0,0,.2)',
      }}>
        <span style={{ color: '#FF6B1A' }}>♦</span>
        ABOUT ME
        <span style={{ color: '#2962FF' }}>♦</span>
      </div>

      {/* Card — #F3ECDA cream */}
      <div
        className="about-3col"
        style={{
          background: '#F3ECDA', color: '#101218',
          borderRadius: 28,
          padding: '28px 28px 28px 42px',
          display: 'grid', gridTemplateColumns: 'auto 1fr auto',
          alignItems: 'center', gap: 24,
          boxShadow: '0 20px 50px rgba(0,0,0,.55)',
          position: 'relative',
        }}
      >
        {/* Orange left accent bar */}
        <div aria-hidden="true" style={{
          position: 'absolute', left: -14, top: 12, bottom: 12, width: 28,
          background: 'linear-gradient(180deg,#FF6B1A 0%,#CC5514 100%)',
          borderRadius: 18, zIndex: -1,
        }} />

        {/* Pixel avatar — blue aura */}
        <div style={{
          width: 118, height: 118, borderRadius: 22,
          background: '#1A1D28',
          border: '4px solid #2962FF',
          boxShadow: '0 0 22px rgba(41,98,255,.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden', imageRendering: 'pixelated', flexShrink: 0,
        }}>
          <PixelAvatar size={104} />
        </div>

        {/* Bio text */}
        <div>
          <h2 style={{
            fontFamily: "'Silkscreen',monospace",
            fontSize: 'clamp(1.35rem,3vw,1.95rem)',
            color: '#101218', letterSpacing: '-.02em',
            borderBottom: '1px solid rgba(16,18,24,.15)',
            paddingBottom: 6, marginBottom: 8,
          }}>SPIKEY SIVA</h2>
          <p style={{ fontSize: '.82rem', lineHeight: 1.6, color: 'rgba(16,18,24,.78)', fontWeight: 500, maxWidth: '52ch' }}>
            A Graphic Designer and Visual Creator from Chennai, India.
            I design visuals, edit videos and build digital experiences that tell a story.
          </p>
          <p style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: '.62rem', color: 'rgba(16,18,24,.45)',
            letterSpacing: '.05em', marginTop: 10,
          }}>
            DESIGN_02.EXE — CHENNAI / REMOTE — EST. 2021
          </p>
        </div>

        {/* Role badge */}
        <div style={{
          border: '1.5px solid rgba(41,98,255,.3)',
          borderRadius: 18, padding: '12px 18px',
          fontFamily: "'Space Grotesk',sans-serif",
          fontSize: '.78rem', fontWeight: 700, lineHeight: 1.6,
          color: '#101218',
          background: 'rgba(255,255,255,.45)',
          flexShrink: 0,
        }}>
          {['Creative', 'Designer', '& Visual Creator'].map(r => (
            <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: '#FF6B1A' }}>•</span> {r}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
