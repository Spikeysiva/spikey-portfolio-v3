import React, { useState } from 'react';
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

const HERO_MODES = ['Design', 'Edit', 'Create'];

/* ── Centered mode pill + FEATURED WORK badge row ── */
function ModePillAndBadge({ mode, setMode, onOpenProject }) {
  return (
    <div
      className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10"
      style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:14, marginTop:0, marginBottom:8 }}
    >
      {/* Design | Edit | Create pill */}
      <div style={{
        display:'inline-flex', alignItems:'center', gap:4,
        borderRadius:999,
        background:'rgba(8,10,18,.97)', backdropFilter:'blur(12px)',
        border:'1.5px solid rgba(255,107,26,.72)',
        padding:'7px 8px',
        boxShadow:'0 0 22px rgba(255,107,26,.18), 0 14px 38px rgba(0,0,0,.7)',
        whiteSpace:'nowrap',
      }}>
        {HERO_MODES.map((m, idx) => {
          const on = mode === m;
          return (
            <React.Fragment key={m}>
              <button
                onClick={() => setMode(m)}
                style={{
                  padding:'7px 20px', borderRadius:999,
                  fontSize:12, fontFamily:"'Space Grotesk',sans-serif",
                  fontWeight:on?700:500, letterSpacing:'.04em',
                  cursor:'pointer', border:'none', transition:'all .2s',
                  background:on?'#FF6B1A':'transparent',
                  color:on?'#0A0B10':'rgba(243,236,218,.85)',
                  boxShadow:on?'0 0 20px rgba(255,107,26,.55), inset 0 1px 0 rgba(255,255,255,.15)':'none',
                }}
                onMouseEnter={e=>{ if(!on){e.currentTarget.style.color='#FF8533';e.currentTarget.style.background='rgba(255,107,26,.08)';} }}
                onMouseLeave={e=>{ if(!on){e.currentTarget.style.color='rgba(243,236,218,.85)';e.currentTarget.style.background='transparent';} }}
              >{m}</button>
              {idx < HERO_MODES.length - 1 && (
                <span style={{ color:'rgba(255,255,255,.18)', fontSize:12 }}>|</span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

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

      {/* ── Mode pill centered above FEATURED WORK ── */}
      <ModePillAndBadge mode={heroMode} setMode={setHeroMode} onOpenProject={onCaseStudy} />

      {/* ── Featured Work carousel ── */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mt-2 sm:mt-4">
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
