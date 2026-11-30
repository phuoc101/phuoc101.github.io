import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, EmptyState, ProgressBar, Tags } from '../components/UI';
import { anime, pages } from '../lib/content';
import { animeStatus, hashHue, initials, readingProgress } from '../lib/helpers';

const filters = [
  { key: 'all', label: 'All titles' },
  { key: 'watching', label: 'Watching' },
  { key: 'completed', label: 'Completed' },
  { key: 'planned', label: 'Plan to Watch' },
];

const toneFor = {
  watching: 'accent',
  completed: 'success',
  planned: 'muted',
};

function AnimeCover({ item }) {
  if (item.cover) {
    return <img src={item.cover} alt={`Cover of ${item.title}`} loading="lazy" />;
  }
  const hue = 290 + (hashHue(item.title) % 65);
  return (
    <div className="generated-cover anime-cover" style={{ '--cover-hue': hue }} aria-hidden="true">
      <span className="anime-cover__sparkle">✦</span>
      <strong>{initials(item.title)}</strong>
      <small>{item.type}</small>
    </div>
  );
}

export default function Anime() {
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');

  const types = useMemo(
    () => [...new Set(anime.map((item) => item.type).filter(Boolean))].sort(),
    [],
  );

  const counts = {
    all: anime.length,
    watching: anime.filter((item) => animeStatus(item.status).key === 'watching').length,
    completed: anime.filter((item) => animeStatus(item.status).key === 'completed').length,
    planned: anime.filter((item) => animeStatus(item.status).key === 'planned').length,
  };

  const filtered = anime.filter((item) => {
    const matchesStatus = status === 'all' || animeStatus(item.status).key === status;
    const matchesType = type === 'all' || item.type === type;
    return matchesStatus && matchesType;
  });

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

      <div className="reading-summary">
        {filters.filter((filter) => filter.key !== 'all').map((filter) => (
          <button
            type="button"
            className="reading-stat"
            key={filter.key}
            onClick={() => setStatus(filter.key)}
          >
            <Icon name={filter.key === 'watching' ? 'tv' : filter.key === 'completed' ? 'check' : 'spark'} size={18} />
            <strong>{String(counts[filter.key]).padStart(2, '0')}</strong>
            <span>{filter.label}</span>
          </button>
        ))}
      </div>

      <div className="filter-bar filter-bar--other">
        <div className="chip-group" role="group" aria-label="Filter by watch status">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.key}
              className={`chip ${status === filter.key ? 'is-active' : ''}`}
              onClick={() => setStatus(filter.key)}
            >
              {filter.label}
              <span className="chip__count">{counts[filter.key]}</span>
            </button>
          ))}
        </div>
        <label className="select-field">
          <Icon name="spark" size={15} />
          <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Filter by type">
            <option value="all">All types</option>
            {types.map((option) => <option value={option} key={option}>{option}</option>)}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Nothing in this list yet" description="Try clearing a filter." />
      ) : (
        <div className="book-grid">
          {filtered.map((item) => {
            const info = animeStatus(item.status);
            const progress = readingProgress(item);
            return (
              <article className="book-card anime-card" key={item.slug}>
                <div className="book-card__cover">
                  <AnimeCover item={item} />
                  <Badge tone={toneFor[info.key] || 'default'}>{info.label}</Badge>
                </div>
                <div className="book-card__body">
                  <div className="anime-card__top">
                    <Badge tone="outline">{item.type}</Badge>
                    {item.year && <span className="mono">{item.year}</span>}
                  </div>
                  <h2>{item.title}</h2>
                  {item.studio && <p className="anime-card__studio">{item.studio}</p>}
                  <div className="book-card__meta mono">
                    <span>
                      {item.total
                        ? `${item.current || 0} / ${item.total} ${item.unit || 'episodes'}`
                        : 'not started yet'}
                    </span>
                  </div>
                  <div className="progress-row">
                    <span>Progress</span>
                    <strong>{progress}%</strong>
                  </div>
                  <ProgressBar value={progress} label={`${item.title} progress`} />
                  {item.rating && (
                    <div className="anime-card__rating" aria-label={`Rated ${item.rating} out of 5`}>
                      {'★'.repeat(Math.min(5, Number(item.rating)))}
                      {'☆'.repeat(Math.max(0, 5 - Number(item.rating)))}
                    </div>
                  )}
                  {item.body && (
                    <details className="disclosure disclosure--book">
                      <summary>Notes</summary>
                      <Markdown>{item.body}</Markdown>
                    </details>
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
