import { useState } from 'react';
import Navbar          from './components/Navbar';
import HeroPortal      from './components/HeroPortal';
import CircuitDivider  from './components/CircuitDivider';
import AboutCard       from './components/AboutCard';
import ServicesGrid    from './components/ServicesGrid';
import FannedCarousel  from './components/FannedCarousel';
import SoftwareCtaDock from './components/SoftwareCtaDock';
import QuoteFooter     from './components/QuoteFooter';

import ShowreelModal   from './components/modals/ShowreelModal';
import CaseStudyModal  from './components/modals/CaseStudyModal';
import InquiryModal    from './components/modals/InquiryModal';

export default function App() {
  const [showreel,   setShowreel]   = useState(false);
  const [caseStudy,  setCaseStudy]  = useState(null);
  const [inquiry,    setInquiry]    = useState(false);
  const [heroMode,   setHeroMode]   = useState('Design'); // lifted from HeroPortal

  return (
    <>
      {/*
        Navbar: sculpted orange rounded-bottom bar, contained in max-width wrapper.
        HeroPortal: depth frame starts directly below, also max-width capped.
        Both use side padding so they align with the rest of the page.
      */}
      <div style={{ width: '100%', maxWidth: 960, margin: '0 auto', padding: '0 16px' }}>
        <Navbar />
        <HeroPortal onOpenReel={() => setShowreel(true)} activeMode={heroMode} onModeChange={setHeroMode} />
        {/* Action strip sits immediately below the hero card, inside the same container */}
        <CircuitDivider onShowreel={() => setShowreel(true)} activeMode={heroMode} />
      </div>

      {/* Rest of page */}
      <main style={{ width: '100%', maxWidth: 920, margin: '0 auto', padding: '0 20px 48px' }}>
        <AboutCard />
        <ServicesGrid onSelectService={() => setInquiry(true)} />
        <FannedCarousel onOpenProject={p => setCaseStudy(p)} />
        <SoftwareCtaDock onInquiry={() => setInquiry(true)} />
        <QuoteFooter />
      </main>

      {/* Modals */}
      <ShowreelModal
        open={showreel}
        onClose={() => setShowreel(false)}
      />
      <CaseStudyModal
        open={!!caseStudy}
        onClose={() => setCaseStudy(null)}
        project={caseStudy}
        onInquiry={() => setInquiry(true)}
      />
      <InquiryModal
        open={inquiry}
        onClose={() => setInquiry(false)}
      />
    </>
  );
}
