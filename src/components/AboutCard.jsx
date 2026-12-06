import PixelAvatar from './svgs/PixelAvatar';

export default function AboutCard() {
  return (
    <section id="about" className="relative mt-9">

      {/* Protruding tab */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-[3] flex items-center gap-1.5 font-sans font-extrabold text-[0.74rem] tracking-widest"
        style={{
          top: -18, background: '#EFE8C8', color: '#111209',
          padding: '5px 22px',
          borderTopLeftRadius: 14, borderTopRightRadius: 14,
        }}
      >
        <span>♦</span> ABOUT ME <span style={{ color: '#EAB816' }}>♦</span>
      </div>

      {/* Card */}
      <div
        className="about-3col relative rounded-[28px]"
        style={{
          background: '#EFE8C8', color: '#111209',
          padding: '28px 28px 28px 42px',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          alignItems: 'center',
          gap: 24,
          boxShadow: '0 18px 40px rgba(0,0,0,.45)',
        }}
      >
        {/* Gold left accent */}
        <div
          aria-hidden="true"
          className="absolute rounded-[18px]"
          style={{ left: -14, top: 12, bottom: 12, width: 28, background: '#EAB816', zIndex: -1 }}
        />

        {/* Pixel avatar */}
        <div
          className="shrink-0 flex items-center justify-center overflow-hidden"
          style={{
            width: 118, height: 118, borderRadius: 22,
            background: '#1B1D10',
            border: '4px solid #D6E814',
            boxShadow: '0 0 22px rgba(214,232,20,.55)',
            imageRendering: 'pixelated',
          }}
        >
          <PixelAvatar size={104} />
        </div>

        {/* Bio */}
        <div>
          <h2
            className="font-pixel"
            style={{
              fontSize: 'clamp(1.35rem,3vw,1.95rem)',
              color: '#111209',
              letterSpacing: '-0.02em',
              borderBottom: '1px solid rgba(17,18,9,.2)',
              paddingBottom: 6, marginBottom: 8,
            }}
          >
            SPIKEY SIVA
          </h2>
          <p className="font-sans font-medium text-[0.82rem] leading-relaxed" style={{ color: '#262819', maxWidth: '52ch' }}>
            A Graphic Designer and Visual Creator from Chennai, India.
            I design visuals, edit videos and build digital experiences that tell a story.
          </p>
          <p className="font-mono text-[0.62rem] tracking-[0.05em] mt-2.5" style={{ color: 'rgba(17,18,9,.5)' }}>
            DESIGN_02.EXE — CHENNAI / REMOTE — EST. 2021
          </p>
        </div>

        {/* Role badge */}
        <div
          className="shrink-0 flex flex-col gap-1.5 font-sans font-bold text-[0.78rem] leading-snug rounded-[18px]"
          style={{
            border: '1px solid #8D8563',
            padding: '12px 18px',
            color: '#111209',
            background: 'rgba(255,255,255,.28)',
          }}
        >
          {['Creative', 'Designer', '& Visual Creator'].map(r => (
            <div key={r} className="flex items-center gap-1.5">
              <span style={{ color: '#EAB816' }}>•</span> {r}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
