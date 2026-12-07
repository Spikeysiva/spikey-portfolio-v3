import TechText from './TechText';

/*
  TechTextSection — responsive wrapper for the React Bits <TechText /> component.
  Displays the interactive SPIKEY wordmark with orange accent, letter-reveal,
  draggable physics, specks, and sweep animation.
*/
export default function TechTextSection() {
  return (
    <section
      aria-label="SPIKEY interactive wordmark"
      className="mt-10 mb-2"
      /*
        overflow-x: clip on the section prevents dragged letters or
        specks from causing horizontal page scroll on mobile/desktop.
        Not 'hidden' — that would create a new BFC and clip position:fixed
        elements inside (there are none here, but it's safer).
      */
      style={{ overflowX: 'clip' }}
    >
      {/*
        Responsive height wrapper:
          110px  on xs (mobile 375px+)
          140px  on sm (640px+)
          170px  on md (768px+)
        TechText fills 100% of its container via CSS; fontSize prop is the
        maximum size hint — the component scales down automatically to fit.
      */}
      <div className="w-full h-[110px] sm:h-[140px] md:h-[170px] relative">
        <TechText
          text="SPIKEY"
          color="#F5F0E1"
          accentColor="#FF6B1A"
          reveal="letter"
          selection={true}
          labels={true}
          specks={15}
          clickKick={true}
          draggable={true}
          bounce={0.4}
          sweep={true}
          fontSize={110}
          fontWeight={700}
          align="center"
          softness={0.7}
          reach={200}
          speed={1}
          strokeWidth={1.5}
          lineStyle="dashed"
          dashLength={4}
          dashGap={2}
          intro="none"
          guides={false}
        />
      </div>
    </section>
  );
}
