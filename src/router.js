/**
 * Minimal zero-dependency SPA router.
 * Uses the HTML5 History API + popstate.
 * Works with Vercel's catch-all rewrite in vercel.json.
 */
import { useState, useEffect, useCallback } from 'react';

/** Navigate programmatically */
export function navigate(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

/** Current pathname, normalised (trailing slash stripped, keeps '/') */
function getPath() {
  const p = window.location.pathname.replace(/\/$/, '') || '/';
  return p;
}

/** Hook — returns [currentPath, navigate] */
export function useRouter() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const handler = () => setPath(getPath());
    window.addEventListener('popstate', handler);
    return () => window.removeEventListener('popstate', handler);
  }, []);

  const go = useCallback((to) => navigate(to), []);
  return [path, go];
}
