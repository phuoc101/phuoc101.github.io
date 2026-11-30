import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { site } from '../lib/content';

const links = [
  { to: '/', label: 'About', end: true },
  { to: '/publications', label: 'Publications' },
  { to: '/projects', label: 'Projects' },
  { to: '/cv', label: 'CV' },
];

const otherLinks = [
  { to: '/other/reading', label: 'Reading List', description: 'What I am reading & progress', icon: 'book' },
  { to: '/other/anime', label: 'Anime & Manga', description: 'Watchlist, favourites & notes', icon: 'tv' },
  { to: '/other/sports', label: 'Sports', description: 'Running, badminton & Strava', icon: 'activity' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [otherOpen, setOtherOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOtherOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function onPointerDown(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOtherOpen(false);
      }
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') setOtherOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const otherActive = location.pathname.startsWith('/other');

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="brand" aria-label={`${site.name} — home`}>
          <span className="brand__mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand__text">
            <strong>{site.short_name || site.name}</strong>
            <small>research · running · books</small>
          </span>
        </Link>

        <nav className={`navbar__nav ${mobileOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`nav-link nav-dropdown__trigger ${otherActive ? 'is-active' : ''}`}
              aria-expanded={otherOpen}
              aria-haspopup="true"
              onClick={() => setOtherOpen((open) => !open)}
            >
              Other
              <Icon name="chevronDown" size={14} className={otherOpen ? 'is-rotated' : ''} />
            </button>
            {otherOpen && (
              <div className="nav-dropdown__panel" role="menu">
                {otherLinks.map((link) => (
                  <Link key={link.to} to={link.to} className="nav-dropdown__item" role="menuitem">
                    <span className="nav-dropdown__icon"><Icon name={link.icon} size={16} /></span>
                    <span>
                      <strong>{link.label}</strong>
                      <small>{link.description}</small>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="icon-button mobile-theme"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
          <a className="nav-cta" href={`mailto:${site.email}`}>
            Contact <Icon name="arrowUpRight" size={14} />
          </a>
          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
