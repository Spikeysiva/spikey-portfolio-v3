import { useState } from 'react';
import { useRouter, navigate } from './router.js';

import Navbar         from './components/Navbar';
import HeroPortal     from './components/HeroPortal';
import FannedCarousel from './components/FannedCarousel';
import ThingsMade     from './components/ThingsMade';
import QuoteFooter    from './components/QuoteFooter';
import AboutPage      from './pages/AboutPage';
import ProjectsPage   from './pages/ProjectsPage';

import ShowreelModal  from './components/modals/ShowreelModal';
import CaseStudyModal from './components/modals/CaseStudyModal';
import InquiryModal   from './components/modals/InquiryModal';

/* ── Home page ── */
function HomePage({ onShowreel, onCaseStudy, heroMode, setHeroMode }) {
  return (
    <div className="w-full" style={{ overflowX:'clip' }}>

      {/* ── Hero ── */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <HeroPortal
          onOpenReel={onShowreel}
          activeMode={heroMode}
          onModeChange={setHeroMode}
        />
      </div>

      {/* ── Featured Work carousel ── */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mt-10 sm:mt-14">
        <FannedCarousel onOpenProject={onCaseStudy} />
      </div>

      {/* ── Things I've Made + footer ── */}
      <main className="w-full max-w-[1024px] mx-auto px-4 sm:px-6 lg:px-10 pb-8 flex flex-col gap-y-10 sm:gap-y-14">
        <ThingsMade onExplore={onCaseStudy} />
        <QuoteFooter />
      </main>
    </div>
  );
}

/* ── Root ── */
export default function App() {
  const [path]      = useRouter();
  const [showreel,  setShowreel]  = useState(false);
  const [caseStudy, setCaseStudy] = useState(null);
  const [inquiry,   setInquiry]   = useState(false);
  const [heroMode,  setHeroMode]  = useState('Design');

  /* Resolve which page renders */
  const renderPage = () => {
    if (path === '/about')    return <AboutPage />;
    if (path === '/projects') return <ProjectsPage />;
    return (
      <HomePage
        onShowreel={() => setShowreel(true)}
        onCaseStudy={p => setCaseStudy(p)}
        heroMode={heroMode}
        setHeroMode={setHeroMode}
      />
    );
  };

  return (
    <div className="w-full" style={{ overflowX:'clip' }}>

      {/* ── Shared sticky Navbar ── */}
      <div
        className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10"
        style={{ position:'sticky', top:0, zIndex:100, background:'transparent' }}
      >
        <Navbar activePath={path} />
      </div>

      {/* ── Page content ── */}
      {renderPage()}

      {/* ── Global modals ── */}
      <ShowreelModal  open={showreel}    onClose={() => setShowreel(false)} />
      <CaseStudyModal
        open={!!caseStudy}
        onClose={() => setCaseStudy(null)}
        project={caseStudy}
        onInquiry={() => { setCaseStudy(null); setInquiry(true); }}
      />
      <InquiryModal open={inquiry} onClose={() => setInquiry(false)} />
    </div>
  );
}
