import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import IcebergMenu, { ICEBERG_SECTIONS } from './IcebergMenu';

const PATH_TO_SECTION = {
  '/publications': 'publications',
  '/projects': 'projects',
  '/cv': 'cv',
  '/other': 'reading',
  '/other/reading': 'reading',
  '/other/anime': 'anime',
  '/other/sports': 'sports',
  '/reading': 'reading',
  '/anime': 'anime',
  '/sports': 'sports',
  '/contact': 'contact',
};

export default function Layout() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => localStorage.getItem('site-theme') || 'light');
  const [scroll, setScroll] = useState(0);
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('site-theme', theme);
  }, [theme]);

  useEffect(() => {
    const targetId = location.hash
      ? location.hash.slice(1)
      : PATH_TO_SECTION[location.pathname];

    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        setActiveId(targetId);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const height = doc.scrollHeight - window.innerHeight;
      setScroll(height > 0 ? Math.min(100, Math.max(0, (window.scrollY / height) * 100)) : 0);

      // Determine active section based on viewport anchor line
      const anchor = window.innerHeight * 0.35;
      let current = ICEBERG_SECTIONS[0].id;
      for (const { id } of ICEBERG_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchor) {
          current = id;
        }
      }
      // Snap to contacts when scrolled right to the bottom
      if (height > 0 && window.scrollY >= height - 40) {
        current = 'contact';
      }
      setActiveId(current);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: `${scroll}%` }} aria-hidden="true" />
      <main id="main-content">
        <Outlet />
      </main>
      <IcebergMenu
        activeId={activeId}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
    </div>
  );
}
