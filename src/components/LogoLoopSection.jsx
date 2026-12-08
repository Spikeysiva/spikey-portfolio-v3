import LogoLoop from './LogoLoop';
import {
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiAdobelightroom,
  SiDavinciresolve,
} from 'react-icons/si';

const softwareLogos = [
  { node: <SiAdobephotoshop />, title: 'Photoshop', href: 'https://www.adobe.com/products/photoshop.html', hoverColor: '#31A8FF' },
  { node: <SiAdobeillustrator />, title: 'Illustrator', href: 'https://www.adobe.com/products/illustrator.html', hoverColor: '#FF9A00' },
  { node: <SiAdobepremierepro />, title: 'Premiere Pro', href: 'https://www.adobe.com/products/premiere.html', hoverColor: '#9999FF' },
  { node: <SiAdobeaftereffects />, title: 'After Effects', href: 'https://www.adobe.com/products/aftereffects.html', hoverColor: '#9999FF' },
  { node: <SiAdobelightroom />, title: 'Lightroom', href: 'https://www.adobe.com/products/photoshop-lightroom.html', hoverColor: '#31A8FF' },
  { node: <SiDavinciresolve />, title: 'DaVinci Resolve', href: 'https://www.blackmagicdesign.com/products/davinciresolve', hoverColor: '#E6C15A' },
];

export default function LogoLoopSection() {
  return (
    <section
      aria-label="Creative software"
      className="my-8 sm:my-10"
      style={{ overflow: 'hidden' }}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <p
          style={{
            margin: 0,
            color: 'rgba(245,240,225,.48)',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.66rem',
            fontWeight: 700,
            letterSpacing: '.18em',
            textTransform: 'uppercase',
          }}
        >
          Software in my workflow
        </p>
        <span
          aria-hidden="true"
          style={{
            height: 1,
            flex: 1,
            maxWidth: 120,
            background: 'linear-gradient(90deg, rgba(255,107,26,.55), transparent)',
          }}
        />
      </div>

      <div
        style={{
          height: 92,
          width: '100%',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <LogoLoop
          logos={softwareLogos}
          speed={80}
          direction="left"
          logoHeight={38}
          gap={60}
          hoverSpeed={30}
          scaleOnHover={false}
          ariaLabel="Creative software used by SPIKEY"
        />
      </div>
    </section>
  );
}
