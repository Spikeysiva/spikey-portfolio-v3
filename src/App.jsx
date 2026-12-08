import { useRouter } from './router.js';

import HomePage      from './pages/HomePage';
import AboutPage     from './pages/AboutPage';
import ProjectsPage  from './pages/ProjectsPage';
import Navbar        from './components/Navbar';

export default function App() {
  const [path] = useRouter();

  /* Shared sticky navbar — passes current path for active-link highlight */
  const nav = (
    <div style={{ position:'sticky', top:0, zIndex:100, background:'transparent' }}>
      <Navbar activePath={path} />
    </div>
  );

  /* /about and /projects use the shared Navbar + their own page layout.
     / (home) renders HomePage which owns its own full nav so we skip the shared one. */
  if (path === '/about')    return <><div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">{nav}</div><AboutPage /></>;
  if (path === '/projects') return <><div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">{nav}</div><ProjectsPage /></>;

  /* Home — full self-contained page */
  return <HomePage />;
}
