import { useState } from 'react';
import Navbar         from './components/Navbar';
import HeroPortal     from './components/HeroPortal';
import FannedCarousel from './components/FannedCarousel';
import ThingsMade     from './components/ThingsMade';
import QuoteFooter    from './components/QuoteFooter';

import ShowreelModal  from './components/modals/ShowreelModal';
import CaseStudyModal from './components/modals/CaseStudyModal';
import InquiryModal   from './components/modals/InquiryModal';

export default function App() {
  const [showreel,  setShowreel]  = useState(false);
  const [caseStudy, setCaseStudy] = useState(null);
  const [inquiry,   setInquiry]   = useState(false);
  const [heroMode,  setHeroMode]  = useState('Design');

  return (
    <div className="w-full" style={{ overflowX: 'clip' }}>

      {/* ── Navbar + Hero ── */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <Navbar />
        <HeroPortal
          onOpenReel={() => setShowreel(true)}
          activeMode={heroMode}
          onModeChange={setHeroMode}
        />
      </div>

      {/* ── Featured Work carousel ── */}
      <div id="projects" className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mt-10 sm:mt-14">
        <FannedCarousel onOpenProject={p => setCaseStudy(p)} />
      </div>

      {/* ── Things I've Made ── */}
      <main id="services" className="w-full max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-10 pb-8 flex flex-col gap-y-10 sm:gap-y-14">
        <ThingsMade onExplore={p => setCaseStudy(p)} />
        <QuoteFooter />
      </main>

      {/* ── Modals ── */}
      <ShowreelModal  open={showreel}    onClose={() => setShowreel(false)} />
      <CaseStudyModal
        open={!!caseStudy}
        onClose={() => setCaseStudy(null)}
        project={caseStudy}
        onInquiry={() => setInquiry(true)}
      />
      <InquiryModal open={inquiry} onClose={() => setInquiry(false)} />
    </div>
  );
}
