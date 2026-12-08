import { useState } from 'react';
import Navbar          from './components/Navbar';
import HeroPortal      from './components/HeroPortal';
import CircuitDivider  from './components/CircuitDivider';
import AboutCard       from './components/AboutCard';
import FannedCarousel  from './components/FannedCarousel';
import ThingsMade      from './components/ThingsMade';
import SoftwareCtaDock from './components/SoftwareCtaDock';
import LogoLoopSection from './components/LogoLoopSection';
import TechTextSection from './components/TechTextSection';
import QuoteFooter     from './components/QuoteFooter';

import ShowreelModal   from './components/modals/ShowreelModal';
import CaseStudyModal  from './components/modals/CaseStudyModal';
import InquiryModal    from './components/modals/InquiryModal';

export default function App() {
  const [showreel,  setShowreel]  = useState(false);
  const [caseStudy, setCaseStudy] = useState(null);
  const [inquiry,   setInquiry]   = useState(false);
  const [heroMode,  setHeroMode]  = useState('Design');

  return (
    /*
      Single page-level wrapper.
      overflow-x: clip rather than overflow: hidden so that
      floating badges/toasts aren't clipped on the y-axis.
    */
    <div style={{ overflowX: 'clip' }}>

      {/* ── Unified max-width container ──────────────────
          max-w-[1160px] on large screens; fluid 100% below.
          px-3 (12px) mobile → px-6 (24px) sm → px-8 (32px) lg
      ──────────────────────────────────────────────────── */}
      <div className="w-full max-w-[1160px] mx-auto px-3 sm:px-6 lg:px-8">
        <Navbar />
        <HeroPortal
          onOpenReel={() => setShowreel(true)}
          activeMode={heroMode}
          onModeChange={setHeroMode}
        />
        {/* Action strip — immediately below hero, same container */}
        <CircuitDivider
          onShowreel={() => setShowreel(true)}
          activeMode={heroMode}
        />
      </div>

      {/* ── Main content ─────────────────────────────────
          Slightly narrower cap (960px) keeps text readable.
          Shares the same responsive horizontal padding.
      ──────────────────────────────────────────────────── */}
      <main className="w-full max-w-[960px] mx-auto px-3 sm:px-6 lg:px-8 pb-12">
        <AboutCard onContact={() => setInquiry(true)} />
        <FannedCarousel onOpenProject={p => setCaseStudy(p)} />
        <ThingsMade onExplore={p => setCaseStudy(p)} />
        <SoftwareCtaDock onInquiry={() => setInquiry(true)} />
        <LogoLoopSection />
        <TechTextSection />
        <QuoteFooter />
      </main>

      {/* ── Modals ─────────────────────────────────────── */}
      <ShowreelModal  open={showreel}    onClose={() => setShowreel(false)} />
      <CaseStudyModal
        open={!!caseStudy}
        onClose={() => setCaseStudy(null)}
        project={caseStudy}
        onInquiry={() => setInquiry(true)}
      />
      <InquiryModal   open={inquiry}     onClose={() => setInquiry(false)} />
    </div>
  );
}
