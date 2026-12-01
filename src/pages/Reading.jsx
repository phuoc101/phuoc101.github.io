import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, EmptyState, ProgressBar, StarRating, Tags } from '../components/UI';
import { books, pages } from '../lib/content';
import {
  formatDate,
  hashHue,
  initials,
  readingProgress,
  readingStatus,
} from '../lib/helpers';

const filters = [
  { key: 'all', label: 'All books' },
  { key: 'reading', label: 'Currently Reading' },
  { key: 'completed', label: 'Completed' },
  { key: 'planned', label: 'Want to Read' },
];

const toneFor = {
  reading: 'accent',
  completed: 'success',
  planned: 'muted',
};

function BookCover({ book }) {
  if (book.cover) {
    return <img src={book.cover} alt={`Cover of ${book.title}`} loading="lazy" />;
  }
  return (
    <div className="generated-cover" style={{ '--cover-hue': hashHue(book.title) }} aria-hidden="true">
      <strong>{initials(book.title)}</strong>
      <small>{book.tags?.[0] || 'book'}</small>
    </div>
  );
}

export default function Reading() {
  const [status, setStatus] = useState('all');
  const [category, setCategory] = useState('all');

  const categories = useMemo(
    () => [...new Set(books.flatMap((book) => book.tags || []))].sort(),
    [],
  );

  const counts = {
    all: books.length,
    reading: books.filter((book) => readingStatus(book.status).key === 'reading').length,
    completed: books.filter((book) => readingStatus(book.status).key === 'completed').length,
    planned: books.filter((book) => readingStatus(book.status).key === 'planned').length,
  };

  const filtered = books.filter((book) => {
    const matchesStatus = status === 'all' || readingStatus(book.status).key === status;
    const matchesCategory = category === 'all' || (book.tags || []).includes(category);
    return matchesStatus && matchesCategory;
  });

  return (
    <div className="container page theme-page">
      <header className="page-header page-header--other">
        <div className="section-kicker">other · reading</div>
        <div className="page-headline">
          <h1>Reading List</h1>
          <Mascot page="reading" />
        </div>
        <Markdown>{pages.reading?.body}</Markdown>
      </header>

      <div className="reading-summary">
        {filters
          .filter((filter) => filter.key !== 'all' && counts[filter.key] > 0)
          .map((filter) => (
            <button
              type="button"
              className="reading-stat"
              key={filter.key}
              onClick={() => setStatus(filter.key)}
            >
              <Icon name={filter.key === 'reading' ? 'book' : filter.key === 'completed' ? 'check' : 'target'} size={18} />
              <strong>{String(counts[filter.key]).padStart(2, '0')}</strong>
              <span>{filter.label}</span>
            </button>
          ))}
      </div>

      <div className="filter-bar filter-bar--other">
        <div className="chip-group" role="group" aria-label="Filter by reading status">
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
          <Icon name="search" size={15} />
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((tag) => <option value={tag} key={tag}>{tag}</option>)}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="Nothing on this shelf yet" description="Try clearing a filter." />
      ) : (
        <div className="book-grid">
          {filtered.map((book) => {
            const info = readingStatus(book.status);
            const progress = readingProgress(book);
            const startLabel = book.startDate
              ? `started ${formatDate(book.startDate)}`
              : info.key === 'reading'
                ? 'in progress'
                : info.key === 'completed'
                  ? 'read'
                  : 'queue';
            return (
              <article className="book-card" key={book.slug}>
                <div className="book-card__cover">
                  <BookCover book={book} />
                  <Badge tone={toneFor[info.key] || 'default'}>{info.label}</Badge>
                </div>
                <div className="book-card__body">
                  <h2>{book.title}</h2>
                  <p className="book-card__author">{book.author}</p>
                  {book.rating && <StarRating rating={book.rating} className="book-card__rating" />}
                  <div className="book-card__meta mono">
                    {book.totalPages ? (
                      <span>
                        {book.currentPage || (info.key === 'completed' ? book.totalPages : 0)} / {book.totalPages} pp
                      </span>
                    ) : (
                      <span>{startLabel}</span>
                    )}
                    {book.finishDate && <span>finished {formatDate(book.finishDate)}</span>}
                  </div>
                  <div className="progress-row">
                    <span>Progress</span>
                    <strong>{progress}%</strong>
                  </div>
                  <ProgressBar value={progress} label={`${book.title} reading progress`} />
                  {book.body && (
                    <details className="disclosure disclosure--book">
                      <summary>Notes &amp; takeaways</summary>
                      <Markdown>{book.body}</Markdown>
                    </details>
                  )}
                  <Tags items={book.tags} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
