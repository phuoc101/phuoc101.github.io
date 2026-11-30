import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, ButtonLink, EmptyState, SectionHead, Tags } from '../components/UI';
import { pages, publications, site } from '../lib/content';

export default function Publications() {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('all');

  const years = useMemo(
    () => [...new Set(publications.map((paper) => paper.year))].sort((a, b) => b - a),
    [],
  );

  const filtered = publications.filter((paper) => {
    const matchesYear = year === 'all' || String(paper.year) === String(year);
    const haystack = [paper.title, paper.venue, (paper.authors || []).join(' '), (paper.tags || []).join(' ')]
      .join(' ')
      .toLowerCase();
    return matchesYear && haystack.includes(query.toLowerCase());
  });

  return (
    <div className="container page">
      <header className="page-header">
        <div className="section-kicker">papers &amp; preprints</div>
        <div className="page-headline">
          <h1>Publications</h1>
          <Mascot page="publications" />
        </div>
        <Markdown>{pages.publications?.body}</Markdown>
      </header>

      <div className="filter-bar">
        <label className="search-field">
          <Icon name="search" size={16} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, authors, topics..."
            aria-label="Search publications"
          />
        </label>
        <div className="chip-group" role="group" aria-label="Filter by year">
          {['all', ...years].map((option) => (
            <button
              type="button"
              key={option}
              className={`chip ${year === option ? 'is-active' : ''}`}
              onClick={() => setYear(option)}
            >
              {option === 'all' ? 'All years' : option}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No publications found" description="Try a different search or year." />
      ) : (
        years
          .filter((groupYear) => filtered.some((paper) => paper.year === groupYear))
          .map((groupYear) => (
            <section className="year-group" key={groupYear}>
              <div className="year-group__marker">
                <span className="mono">[{groupYear}]</span>
              </div>
              <div className="publication-list">
                {filtered
                  .filter((paper) => paper.year === groupYear)
                  .map((paper) => (
                    <article
                      className={`publication-card ${paper.preview ? '' : 'publication-card--no-image'}`.trim()}
                      key={paper.slug}
                    >
                      {paper.preview && (
                        <div className="publication-card__preview">
                          <img src={paper.preview} alt="" loading="lazy" />
                        </div>
                      )}
                      <div className="publication-card__content">
                        <div className="publication-card__labels">
                          <Badge tone="accent">{paper.abbr || paper.type}</Badge>
                          {paper.selected && <Badge tone="gold">★ Selected</Badge>}
                        </div>
                        <h2>{paper.title}</h2>
                        <p className="publication-card__authors">{paper.authors?.join(' · ')}</p>
                        <p className="publication-card__venue">{paper.venue}</p>
                        <Tags items={paper.tags} limit={4} />
                        <details className="disclosure">
                          <summary>Abstract</summary>
                          <Markdown>{paper.body}</Markdown>
                        </details>
                        <div className="link-row">
                          {paper.pdf && <ButtonLink href={paper.pdf} icon="file">PDF</ButtonLink>}
                          {paper.code && <ButtonLink href={paper.code} icon="code">Code</ButtonLink>}
                          {paper.video && <ButtonLink href={paper.video} icon="play">Video</ButtonLink>}
                          {paper.dataset && <ButtonLink href={paper.dataset} icon="download">Dataset</ButtonLink>}
                          {paper.poster && <ButtonLink href={paper.poster} icon="file">Poster</ButtonLink>}
                          {paper.doi && (
                            <ButtonLink href={`https://doi.org/${paper.doi}`} icon="arrowUpRight">DOI</ButtonLink>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            </section>
          ))
      )}

      <div className="note-panel">
        <Icon name="spark" size={18} />
        <p>
          Full citation list and citation counts are available on{' '}
          <a href={site.google_scholar_url} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
        </p>
      </div>
    </div>
  );
}
