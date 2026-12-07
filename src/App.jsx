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
      {/* Navbar + Hero share the same max-width container so the orange depth frame is flush */}
      <div className="w-full mx-auto px-4 md:px-5" style={{ maxWidth: 960 }}>
        <Navbar />
        <HeroPortal onOpenReel={() => setShowreel(true)} />
      </div>

      <main className="w-full mx-auto px-4 md:px-5 pb-10" style={{ maxWidth: 880 }}>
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
