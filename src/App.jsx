import { useState } from 'react';
import Navbar          from './components/Navbar';
import HeroPortal      from './components/HeroPortal';
import CircuitDivider  from './components/CircuitDivider';
import FannedCarousel  from './components/FannedCarousel';
import ThingsMade      from './components/ThingsMade';
import SoftwareCtaDock from './components/SoftwareCtaDock';
import TechTextSection from './components/TechTextSection';
import QuoteFooter     from './components/QuoteFooter';

import ShowreelModal   from './components/modals/ShowreelModal';
import CaseStudyModal  from './components/modals/CaseStudyModal';
import InquiryModal    from './components/modals/InquiryModal';

/*
  Responsive container system
  ───────────────────────────
  • Page outer: overflow-x:clip, full width
  • Wide (hero/nav):   max-w-[1280px], px-4 → px-6 → px-10
  • Content:           max-w-[1024px], same gutters
  • Narrow (text):     max-w-[800px],  same gutters
  • Sections spaced by gap-y-16 on the main stack
*/

export default function App() {
  const [showreel,  setShowreel]  = useState(false);
  const [caseStudy, setCaseStudy] = useState(null);
  const [inquiry,   setInquiry]   = useState(false);
  const [heroMode,  setHeroMode]  = useState('Design');

  return (
    <div className="w-full" style={{ overflowX: 'clip' }}>

      {/* ── WIDE CONTAINER: Navbar + Hero + Action strip ── */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <Navbar />
        <HeroPortal
          onOpenReel={() => setShowreel(true)}
          activeMode={heroMode}
          onModeChange={setHeroMode}
        />
        <CircuitDivider
          onShowreel={() => setShowreel(true)}
          activeMode={heroMode}
        />
      </div>

      {/* ── FEATURED PROJECTS: same wide container ── */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mt-8 sm:mt-12">
        <FannedCarousel onOpenProject={p => setCaseStudy(p)} />
      </div>

      {/* ── MAIN CONTENT: content-width container ── */}
      <main className="w-full max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-10 pb-16 flex flex-col gap-y-12 sm:gap-y-16">
        <ThingsMade onExplore={p => setCaseStudy(p)} />
        <SoftwareCtaDock onInquiry={() => setInquiry(true)} />
        <TechTextSection />
        <QuoteFooter />
      </main>

      {/* ── MODALS ── */}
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
