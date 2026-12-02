import { useEffect, useState } from 'react';
import Icon from './Icon';

export const ICEBERG_SECTIONS = [
  { id: 'about', label: 'About', depth: '0m', icon: 'spark' },
  { id: 'publications', label: 'Publications', depth: '-60m', icon: 'file' },
  { id: 'projects', label: 'Projects', depth: '-180m', icon: 'code' },
  { id: 'cv', label: 'CV', depth: '-340m', icon: 'trophy' },
  { id: 'reading', label: 'Reading', depth: '-540m', icon: 'book', group: 'Other' },
  { id: 'anime', label: 'Anime', depth: '-720m', icon: 'tv', group: 'Other' },
  { id: 'sports', label: 'Sports', depth: '-860m', icon: 'activity', group: 'Other' },
  { id: 'contact', label: 'Contacts', depth: '-1000m', icon: 'mail' },
];

export default function IcebergMenu({ activeId, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') setMobileOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const current = ICEBERG_SECTIONS.find((item) => item.id === activeId) || ICEBERG_SECTIONS[0];

  // Keep the flat depth order but bundle consecutive entries that share a
  // group, so the personal sections read as one block in the dock.
  const groups = [];
  for (const item of ICEBERG_SECTIONS) {
    const name = item.group || null;
    const last = groups[groups.length - 1];
    if (last && last.name === name) last.items.push(item);
    else groups.push({ name, items: [item] });
  }

  const jumpTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', id === 'about' ? '/' : `/#${id}`);
    }
  };

  return (
    <aside className={`iceberg-dock ${mobileOpen ? 'is-open' : ''}`} aria-label="Iceberg depth navigation">
      <nav className="iceberg-dock__nav">
        <div className="iceberg-dock__list" role="list">
          {groups.map((group) => {
            const items = group.items.map((item) => {
              const active = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  role="listitem"
                  onClick={(event) => {
                    event.preventDefault();
                    jumpTo(item.id);
                  }}
                  className={`iceberg-dock__item ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'location' : undefined}
                >
                  <span className="iceberg-dock__depth mono">{item.depth}</span>
                  <span className="iceberg-dock__dot" aria-hidden="true" />
                  <span className="iceberg-dock__label">{item.label}</span>
                </a>
              );
            });

            if (!group.name) return items;

            return (
              <div
                key={group.name}
                className="iceberg-dock__group"
                role="group"
                aria-label={group.name}
              >
                <span className="iceberg-dock__group-label" aria-hidden="true">
                  {group.name}
                </span>
                {items}
              </div>
            );
          })}
        </div>

        <div className="iceberg-dock__controls">
          <button
            type="button"
            className="iceberg-dock__control"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={15} />
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button
            type="button"
            className="iceberg-dock__control"
            onClick={() => jumpTo('about')}
            aria-label="Scroll back to surface"
            title="Back to surface"
          >
            <Icon name="arrowUpRight" size={15} className="iceberg-dock__up" />
            <span>Top</span>
          </button>
        </div>
      </nav>

      <button
        type="button"
        className="iceberg-dock__toggle"
        onClick={() => setMobileOpen((open) => !open)}
        aria-expanded={mobileOpen}
        aria-label="Toggle iceberg depth menu"
      >
        <span className="mono">{current.depth}</span>
        <strong>{current.label}</strong>
        <Icon name={mobileOpen ? 'close' : 'menu'} size={16} />
      </button>
    </aside>
  );
}
