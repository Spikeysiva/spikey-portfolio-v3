import { useRouter } from './router.js';
import Navbar      from './components/Navbar';
import HomePage    from './pages/HomePage';
import AboutPage   from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';

export default function App() {
  const [path] = useRouter();

  /* /about and /projects share the sticky Navbar + their own layout */
  if (path === '/about') return (
    <div className="w-full" style={{ overflowX:'clip' }}>
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10"
        style={{ position:'sticky', top:0, zIndex:100, background:'transparent' }}>
        <Navbar activePath={path}/>
      </div>
      <AboutPage/>
    </div>
  );

  if (path === '/projects') return (
    <div className="w-full" style={{ overflowX:'clip' }}>
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10"
        style={{ position:'sticky', top:0, zIndex:100, background:'transparent' }}>
        <Navbar activePath={path}/>
      </div>
      <ProjectsPage/>
    </div>
  );

  /* Home owns its own full layout (nav + hero + sections + modals) */
  return <HomePage/>;
}
