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
  const [caseStudy,  setCaseStudy]  = useState(null);   // project | null
  const [inquiry,    setInquiry]    = useState(false);

  return (
    <>
      {/*
        Navbar + HeroPortal: full-width with max-width cap.
        No side padding — the orange header banner + outer depth frame
        are designed to be flush with the container edges.
      */}
      <div style={{ width: '100%', maxWidth: 960, margin: '0 auto' }}>
        <Navbar />
        <HeroPortal onOpenReel={() => setShowreel(true)} />
      </div>

      {/* Rest of page — standard padding */}
      <main className="w-full mx-auto pb-12" style={{ maxWidth: 920, padding: '0 20px 48px' }}>
        <CircuitDivider onShowreel={() => setShowreel(true)} />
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
