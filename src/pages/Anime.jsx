import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, EmptyState, Tags } from '../components/UI';
import { anime, pages } from '../lib/content';
import { hashHue, initials } from '../lib/helpers';

// Each entry carries a title, type, status, rating and tags. The page reads
// those five fields only, and derives its chips and counters from the status
// values the markdown files actually use ("completed", "Up to season 1", ...).
const statusOf = (item) => String(item.status || 'Unlisted').trim();

function AnimeCover({ item }) {
  if (item.cover) {
    return <img src={item.cover} alt={`Cover of ${item.title}`} loading="lazy" />;
  }
  const hue = 290 + (hashHue(item.title) % 65);
  return (
    <div className="generated-cover anime-cover" style={{ '--cover-hue': hue }} aria-hidden="true">
      <span className="anime-cover__sparkle">✦</span>
      <strong>{initials(item.title)}</strong>
      <small>{item.tags?.[0] || item.type || 'title'}</small>
    </div>
  );
}

export default function Anime() {
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');

  const statuses = useMemo(() => {
    const counts = new Map();
    anime.forEach((item) => {
      const label = statusOf(item);
      counts.set(label, (counts.get(label) || 0) + 1);
    });
    return [...counts.entries()].map(([label, count]) => ({ label, count }));
  }, []);

  const types = useMemo(
    () => [...new Set(anime.map((item) => item.type).filter(Boolean))].sort(),
    [],
  );

  const total = anime.length;
  const filtered = anime.filter((item) => {
    const matchesStatus = status === 'all' || statusOf(item) === status;
    const matchesType = type === 'all' || item.type === type;
    return matchesStatus && matchesType;
  });

  const chips = [
    { key: 'all', label: 'All titles', count: total },
    ...statuses.map(({ label, count }) => ({ key: label, label, count })),
  ];

  return (
    <div className="container page theme-page">
      <header className="page-header page-header--other">
        <div className="section-kicker">other · anime</div>
        <div className="page-headline">
          <h1>Anime &amp; Manga</h1>
          <Mascot page="anime" />
        </div>
        <Markdown>{pages.anime?.body}</Markdown>
      </header>

      <div className="reading-summary anime-summary">
        {statuses.map(({ label, count }) => (
          <button
            type="button"
            className="reading-stat"
            key={label}
            onClick={() => setStatus(label)}
          >
            <Icon name={label.toLowerCase() === 'completed' ? 'check' : 'spark'} size={18} />
            <strong>{String(count).padStart(2, '0')}</strong>
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="filter-bar filter-bar--other">
        <div className="chip-group" role="group" aria-label="Filter by status">
          {chips.map((chip) => (
            <button
              type="button"
              key={chip.key}
              className={`chip ${status === chip.key ? 'is-active' : ''}`}
              onClick={() => setStatus(chip.key)}
            >
              {chip.label}
              <span className="chip__count">{chip.count}</span>
            </button>
          ))}
        </div>
        {types.length > 1 && (
          <label className="select-field">
            <Icon name="spark" size={15} />
            <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by type">
              <option value="all">All types</option>
              {types.map((option) => <option value={option} key={option}>{option}</option>)}
            </select>
          </label>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Nothing in this list yet" description="Try clearing a filter." />
      ) : (
        <div className="book-grid">
          {filtered.map((item) => {
            const label = statusOf(item);
            return (
              <article className="book-card anime-card" key={item.slug}>
                <div className="book-card__cover">
                  <AnimeCover item={item} />
                  <Badge tone={label.toLowerCase() === 'completed' ? 'success' : 'accent'}>
                    {label}
                  </Badge>
                </div>
                <div className="book-card__body">
                  {item.type && (
                    <div className="anime-card__top">
                      <Badge tone="outline">{item.type}</Badge>
                    </div>
                  )}
                  <h2>{item.title}</h2>
                  {item.rating && (
                    <div className="anime-card__rating" aria-label={`Rated ${item.rating} out of 5`}>
                      {'★'.repeat(Math.min(5, Number(item.rating)))}
                      {'☆'.repeat(Math.max(0, 5 - Number(item.rating)))}
                    </div>
                  )}
                  <Tags items={item.tags} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
