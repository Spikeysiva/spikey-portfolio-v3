import PixelAvatar from './svgs/PixelAvatar';

export default function AboutCard() {
  return (
    <section id="about" className="relative mt-8">

      {/* Floating "ABOUT ME" tab */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 bg-[#F3ECDA] text-[#101218] px-6 py-1.5 rounded-t-xl text-[0.72rem] font-extrabold tracking-widest uppercase whitespace-nowrap shadow-[0_-4px_16px_rgba(0,0,0,.25)]">
        <span className="text-[#FF6B1A] text-[10px]">♦</span>
        ABOUT ME
        <span className="text-[#2962FF] text-[10px]">♦</span>
      </div>

      {/* Cream card */}
      <div className="relative rounded-[28px] border border-white/60 overflow-visible"
        style={{
          background: 'linear-gradient(135deg,#F8F3E6 0%,#EFE8D4 100%)',
          boxShadow: '0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,0.8)',
        }}
      >
        {/* Orange left accent bar */}
        <div aria-hidden="true" className="absolute -left-3 top-3.5 bottom-3.5 w-6 rounded-2xl z-0"
          style={{ background: 'linear-gradient(180deg,#FF6B1A 0%,#CC5514 100%)', boxShadow: '-4px 0 16px rgba(255,107,26,.3)' }}
        />

        {/* 3-col on sm+, single col stacked on mobile */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] items-center gap-6 px-6 sm:px-9 py-8">

          {/* Pixel avatar */}
          <div className="flex justify-center sm:justify-start">
            <div className="w-[108px] h-[108px] rounded-[20px] flex items-center justify-center overflow-hidden shrink-0"
              style={{
                background: 'linear-gradient(145deg,#1A1D28 0%,#0f1220 100%)',
                border: '3px solid #2962FF',
                boxShadow: '0 0 24px rgba(41,98,255,.45),0 8px 24px rgba(0,0,0,.4)',
                imageRendering: 'pixelated',
              }}
            >
              <PixelAvatar size={96} />
            </div>
          </div>

          {/* Bio — centered text on mobile, left on sm+ */}
          <div className="text-center sm:text-left">
            <h2 className="font-extrabold text-[#0A0C14] leading-tight mb-2.5"
              style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:'clamp(1.5rem,3.5vw,2.3rem)', letterSpacing:'-0.02em' }}>
              SPIKEY SIVA
            </h2>
            <p className="text-sm leading-relaxed text-[rgba(16,18,24,.72)] font-medium max-w-[52ch] mx-auto sm:mx-0"
              style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
              A Graphic Designer and Visual Creator from Chennai, India.
              I design visuals, edit videos and build digital experiences that tell a story.
            </p>
            <p className="mt-2.5 text-[0.6rem] tracking-widest uppercase text-[rgba(16,18,24,.38)]"
              style={{ fontFamily:"'JetBrains Mono',monospace" }}>
              DESIGN_02.EXE — CHENNAI / REMOTE — EST. 2021
            </p>
          </div>

          {/* Role badge — centered on mobile, right on sm+ */}
          <div className="flex justify-center sm:justify-end shrink-0">
            <div className="rounded-[18px] px-5 py-3.5 bg-white/50 text-[#0A0C14] text-sm font-bold leading-7"
              style={{ border:'1.5px solid rgba(41,98,255,.28)', boxShadow:'0 4px 16px rgba(0,0,0,.08)' }}>
              {['Creative', 'Designer', '& Visual Creator'].map(r => (
                <div key={r} className="flex items-center gap-2">
                  <span className="text-[#FF6B1A] text-[11px]">•</span>{r}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
