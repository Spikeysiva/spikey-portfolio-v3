import PurpleMonster from './svgs/PurpleMonster';
import PixelGhost    from './svgs/PixelGhost';
import PixelAvatar   from './svgs/PixelAvatar';

export default function HeroPortal({ onShowreel }) {
  return (
    <section id="home" className="relative mt-7">
      {/* ── Main card ── */}
      <div
        className="relative rounded-[34px] overflow-visible"
        style={{
          background: 'linear-gradient(155deg,#585B20 0%,#2C2F15 42%,#1D1F0D 100%)',
          border: '1.5px solid #6D7226',
          padding: 'clamp(28px,5vw,36px) clamp(40px,6vw,56px) 56px',
          boxShadow: '0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.14)',
        }}
      >
        {/* Ambient gold flares */}
        <div aria-hidden="true" className="absolute inset-0 rounded-[34px] pointer-events-none" style={{ background: 'radial-gradient(circle at 0% 50%,rgba(234,184,22,.35) 0%,transparent 55%)' }} />
        <div aria-hidden="true" className="absolute inset-0 rounded-[34px] pointer-events-none" style={{ background: 'radial-gradient(circle at 100% 50%,rgba(234,184,22,.35) 0%,transparent 55%)' }} />

        {/* Gold capsule sidebars */}
        {['left','right'].map(side => (
          <div
            key={side}
            aria-hidden="true"
            className="hide-mobile absolute top-1/2 -translate-y-1/2 rounded-full"
            style={{
              [side]: 16, width: 15, height: 155,
              background: 'linear-gradient(180deg,#F5C81B 0%,#D9A20B 100%)',
              boxShadow: '0 0 18px rgba(234,184,22,.45)',
              zIndex: 1,
            }}
          />
        ))}

        {/* ── 3-col grid ── */}
        <div
          className="hero-3col relative z-[2]"
          style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'start', gap: 16 }}
        >
          {/* LEFT — tag + loading + avatar */}
          <div className="flex flex-col items-start pl-5 gap-4">
            {/* Hanging tag */}
            <div className="flex items-center gap-3.5" style={{ marginTop: -44 }}>
              <div className="rounded-full" style={{ width: 18, height: 18, border: '1.5px solid #6D7226', background: '#12130A', marginTop: 26 }} />
              <div
                className="relative flex items-center justify-center rounded-[14px]"
                style={{
                  width: 54, height: 78, background: '#14150E',
                  transform: 'rotate(26deg)',
                  boxShadow: '0 12px 24px rgba(0,0,0,.5)',
                  border: '1px solid #2F321B',
                }}
              >
                {/* Ring */}
                <div className="absolute" style={{ top: -26, left: '50%', transform: 'translateX(-50%)', width: 18, height: 38, border: '4px solid #E5E4DC', borderRadius: 999 }} />
                {/* Star */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#D6E814">
                  <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"/>
                </svg>
              </div>
            </div>

            {/* Loading bar */}
            <div>
              <div
                className="flex gap-0.5 rounded-full p-0.5"
                style={{ width: 132, height: 14, border: '1.5px solid #D9D6C5', background: 'rgba(0,0,0,.35)' }}
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="load-seg flex-1 rounded-sm" style={{ background: '#D6E814' }} />
                ))}
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i+6} className="flex-1 rounded-sm" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,.12)' }} />
                ))}
              </div>
              <p className="font-mono text-[0.72rem] tracking-[0.14em] text-center mt-1" style={{ color: '#E2DFD0' }}>LOADING...</p>
            </div>

            {/* Pixel avatar with lime aura */}
            <div
              className="flex items-center justify-center overflow-hidden"
              style={{
                width: 72, height: 72, borderRadius: 14, background: '#1B1D10',
                border: '3px solid #D6E814',
                boxShadow: '0 0 0 4px #D6E814,0 0 24px rgba(214,232,20,.55)',
                imageRendering: 'pixelated',
              }}
            >
              <PixelAvatar size={68} />
            </div>
          </div>

          {/* CENTER — purple monster portal */}
          <div className="relative">
            {/* Comic burst lines */}
            <svg className="absolute" style={{ top: 4, right: -28, width: 46, height: 46 }} viewBox="0 0 50 50" fill="none" aria-hidden="true">
              <line x1="6"  y1="14" x2="22" y2="4"  stroke="#E5F820" strokeWidth="4" strokeLinecap="round"/>
              <line x1="12" y1="24" x2="36" y2="18" stroke="#E5F820" strokeWidth="4" strokeLinecap="round"/>
              <line x1="14" y1="34" x2="32" y2="38" stroke="#E5F820" strokeWidth="4" strokeLinecap="round"/>
            </svg>

            {/* Lime circle */}
            <div
              className="flex items-center justify-center overflow-visible"
              style={{
                width: 210, height: 210, marginTop: -12, borderRadius: '50%',
                background: 'radial-gradient(circle at 40% 35%,#E4F71E 0%,#BFD10C 100%)',
                border: '4px solid #16180B',
                boxShadow: '0 0 0 3px rgba(214,232,20,.35),0 16px 35px rgba(0,0,0,.5)',
              }}
            >
              <div className="mascot-float">
                <PurpleMonster size={196} />
              </div>
            </div>
          </div>

          {/* RIGHT — studio text + ghost */}
          <div className="flex flex-col items-end pr-5 gap-5">
            <p className="font-mono text-[0.78rem] leading-relaxed text-left" style={{ color: '#F5F2E6' }}>
              Creative<br />Design Studio<br />from Chennai, India.
            </p>
            <div className="ghost-float mr-3">
              <PixelGhost size={62} />
            </div>
          </div>
        </div>

        {/* ── Title block ── */}
        <div className="text-center relative z-[3]" style={{ marginTop: -8 }}>
          <h1
            className="font-pixel inline-flex items-start"
            style={{
              fontSize: 'clamp(3rem,8.5vw,5.4rem)',
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              color: '#F7F4E8',
              textShadow: '0 6px 24px rgba(0,0,0,.55)',
            }}
          >
            SPIKEY
            <sup className="font-sans font-bold text-xl ml-1 mt-2">®</sup>
          </h1>
          <div
            className="font-mono flex items-center justify-center gap-2.5 mt-2"
            style={{ fontSize: 'clamp(.85rem,2vw,1.1rem)', letterSpacing: '0.3em', color: '#EAE7D8' }}
          >
            CREATIVE PORTFOLIO <span style={{ color: '#D6E814', letterSpacing: 0 }}>↗</span>
          </div>
          <p className="font-mono text-[0.76rem] mt-2.5" style={{ color: '#B4B88E' }}>
            Graphic Design • Video Editing • 2D Animation • Branding • Visual Storytelling
          </p>
        </div>

        {/* ── Bottom pill tab ── */}
        <div
          className="absolute left-1/2 -translate-x-1/2 z-10 flex items-center gap-4 font-sans font-bold text-[0.92rem] rounded-full whitespace-nowrap"
          style={{
            bottom: -20,
            background: 'linear-gradient(90deg,#D5E713 0%,#E3F51D 100%)',
            color: '#111209',
            padding: '10px 32px',
            boxShadow: '0 10px 25px rgba(0,0,0,.45)',
          }}
        >
          {['Design','Edit','Create','Brand'].map((t, i) => (
            <span key={t} className="flex items-center gap-4">
              {i > 0 && <span style={{ opacity: .4, fontWeight: 400 }}>|</span>}
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
