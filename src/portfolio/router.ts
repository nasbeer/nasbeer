import { useEffect, useState } from 'react';

// Minimal pathname router: "/" and "/work/:slug". Netlify rewrites unknown paths to index.html.
const listeners = new Set<() => void>();

export function navigate(to: string) {
  const [path, hash] = to.split('#');
  if (path && path !== window.location.pathname) {
    window.history.pushState({}, '', to);
    listeners.forEach((l) => l());
    requestAnimationFrame(() => {
      if (hash) document.getElementById(hash)?.scrollIntoView();
      else window.scrollTo(0, 0);
    });
  } else if (hash) {
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    window.history.replaceState({}, '', `#${hash}`);
  }
}

export function usePath() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const on = () => setPath(window.location.pathname);
    listeners.add(on);
    window.addEventListener('popstate', on);
    return () => { listeners.delete(on); window.removeEventListener('popstate', on); };
  }, []);
  return path;
}

/** onClick handler for internal links so they don't reload the page. */
export function linkTo(to: string) {
  return (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
}
