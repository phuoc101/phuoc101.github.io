import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Backdrop from './Backdrop';

function routeMeta(pathname) {
  if (pathname.startsWith('/other/reading') || pathname === '/reading') {
    return { section: 'other', page: 'reading' };
  }
  if (pathname.startsWith('/other/anime') || pathname === '/anime') {
    return { section: 'other', page: 'anime' };
  }
  if (pathname.startsWith('/other/sports') || pathname === '/sports') {
    return { section: 'other', page: 'sports' };
  }
  const page = pathname === '/' ? 'home' : pathname.split('/').filter(Boolean)[0];
  return { section: 'main', page };
}

export default function Layout() {
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('site-theme') || 'light';
  });
  const [scroll, setScroll] = useState(0);
  const { section, page } = routeMeta(location.pathname);

  useEffect(() => {
    document.documentElement.dataset.section = section;
    document.documentElement.dataset.page = page;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('site-theme', theme);
  }, [theme]);

  useEffect(() => {
    function onScroll() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(height > 0 ? (window.scrollY / height) * 100 : 0);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: `${scroll}%` }} aria-hidden="true" />
      <div className="ambient ambient--main" aria-hidden="true" />
      <div className="ambient ambient--other" aria-hidden="true" />
      <Backdrop page={page} theme={theme} />
      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
      <main id="main-content" className="page-enter" key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
