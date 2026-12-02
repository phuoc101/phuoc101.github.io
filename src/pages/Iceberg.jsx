import { useMemo, useState } from 'react';
import FunFactBubble from '../components/FunFactBubble';
import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, ButtonLink, EmptyState, MetaItem, SectionHead, StarRating, Tags } from '../components/UI';
import {
  about,
  anime,
  books,
  cv,
  news,
  pages,
  projects,
  publications,
  runsDoc,
  site,
} from '../lib/content';
import { formatDate, formatRange, hashHue, readingStatus } from '../lib/helpers';

const socials = [
  { label: 'GitHub', icon: 'github', url: site.github_url },
  { label: 'Scholar', icon: 'scholar', url: site.google_scholar_url },
  { label: 'LinkedIn', icon: 'linkedin', url: site.linkedin_url },
  { label: 'ORCID', icon: 'file', url: site.orcid_url },
  { label: 'Email', icon: 'mail', url: site.email ? `mailto:${site.email}` : null },
].filter((social) => social.url);

const categoryIcon = {
  Robotics: 'route',
  'Machine Learning': 'activity',
  Competition: 'trophy',
};

const bookFilters = [
  { key: 'all', label: 'All' },
  { key: 'reading', label: 'Reading' },
  { key: 'completed', label: 'Completed' },
  { key: 'planned', label: 'Planned' },
];

const isPlaceholder = (value) => !value || /your_|example|placeholder/i.test(value);

function SectionDepthHeader({ depth, kicker, title, mascotPage, children }) {
  return (
    <div className="iceberg-section__header">
      <div className="section-kicker">
        <span className="depth-pill">{depth}</span>
        <span>{kicker}</span>
      </div>
      <div className="page-headline">
        <h2>{title}</h2>
        <Mascot page={mascotPage} />
      </div>
      {children}
    </div>
  );
}

function Timeline({ items = [], variant }) {
  return (
    <div className={`timeline timeline--${variant}`}>
      {items.map((item, index) => {
        const title = variant === 'education' ? item.institution : item.company;
        const role = variant === 'education' ? item.degree : item.position;
        return (
          <article className="timeline__item" key={`${title}-${index}`}>
            <span className="timeline__node" aria-hidden="true" />
            <div className="timeline__meta">
              <span className="mono">{formatRange(item.start, item.end)}</span>
              {item.location && <MetaItem icon="pin">{item.location}</MetaItem>}
            </div>
            <div className="timeline__body">
              <h3>{title}</h3>
              <p className="timeline__role">
                {role}
                {item.area ? ` · ${item.area}` : ''}
              </p>
              {item.summary && <p>{item.summary}</p>}
              {item.highlights?.length > 0 && (
                <ul>
                  {item.highlights.map((highlight, i) => <li key={i}>{highlight}</li>)}
                </ul>
              )}
              {item.url && (
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-link">
                  Institution website <Icon name="arrowUpRight" size={13} />
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Waterline() {
  return (
    <div className="iceberg-waterline" aria-hidden="true">
      <svg className="iceberg-waterline__waves" viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path
          className="wave wave--back"
          d="M0,48 C220,18 460,78 720,44 C980,12 1210,74 1440,42 L1440,110 L0,110 Z"
        />
        <path
          className="wave wave--foam"
          d="M0,62 C260,92 520,32 760,60 C1020,88 1240,34 1440,62"
          fill="none"
        />
        <path
          className="wave wave--front"
          d="M0,64 C260,94 520,34 760,62 C1020,90 1240,36 1440,64 L1440,110 L0,110 Z"
        />
      </svg>
      <div className="container iceberg-waterline__badge">
        <span className="mono">▼ 0m · waterline — dive below the surface</span>
      </div>
    </div>
  );
}

function SkyDecor() {
  return (
    <div className="sky-decor" aria-hidden="true">
      <span className="sky-sun" />
      <svg className="sky-cloud sky-cloud--a" viewBox="0 0 120 60">
        <path d="M26 56C12 56 2 47 2 36c0-11 9-20 21-20 2-9 10-14 20-14 12 0 21 8 23 18 12-2 22 6 22 17 0 10-8 19-21 19H26Z" />
      </svg>
      <svg className="sky-cloud sky-cloud--b" viewBox="0 0 120 60">
        <path d="M26 56C12 56 2 47 2 36c0-11 9-20 21-20 2-9 10-14 20-14 12 0 21 8 23 18 12-2 22 6 22 17 0 10-8 19-21 19H26Z" />
      </svg>
      <svg className="sky-cloud sky-cloud--c" viewBox="0 0 120 60">
        <path d="M26 56C12 56 2 47 2 36c0-11 9-20 21-20 2-9 10-14 20-14 12 0 21 8 23 18 12-2 22 6 22 17 0 10-8 19-21 19H26Z" />
      </svg>
      <svg className="sky-gull sky-gull--a" viewBox="0 0 34 14">
        <path d="M1 12C6 3 12 3 17 11 22 3 28 3 33 12" />
      </svg>
      <svg className="sky-gull sky-gull--b" viewBox="0 0 34 14">
        <path d="M1 12C6 3 12 3 17 11 22 3 28 3 33 12" />
      </svg>
      <svg className="sky-gull sky-gull--c" viewBox="0 0 34 14">
        <path d="M1 12C6 3 12 3 17 11 22 3 28 3 33 12" />
      </svg>
    </div>
  );
}

function IcebergPeakArt() {
  return (
    <svg className="iceberg-peak-svg" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
      {/* Snow shelf the penguin stands on — as wide as the submerged body */}
      <polygon points="34,58 1166,58 1200,104 0,104" className="peak-snow-top" />
      <polygon points="34,58 600,58 600,104 0,104" className="peak-snow-light" />
      <polygon points="600,58 1166,58 1200,104 600,104" className="peak-snow-mid" />

      {/* Ice wall dropping to the waterline with near-vertical sides */}
      <polygon points="0,104 600,104 560,260 0,260" className="peak-ice-left" />
      <polygon points="600,104 1010,104 1050,260 560,260" className="peak-ice-center" />
      <polygon points="1010,104 1200,104 1200,260 1050,260" className="peak-ice-right" />
      <polygon points="600,104 720,160 560,260" className="peak-ice-facet" />
      <polygon points="1010,104 1130,180 1200,260 1050,260" className="peak-ice-shadow" />

      {/* Crisp crystalline ridge highlights */}
      <polyline
        points="0,260 34,58 1166,58 1200,260"
        className="peak-ridge-stroke"
        fill="none"
      />
      <polyline points="0,104 600,104 560,260" className="peak-inner-stroke" fill="none" />
      <polyline points="600,104 1010,104 1050,260" className="peak-inner-stroke" fill="none" />
      <polyline points="1010,104 1200,104" className="peak-inner-stroke" fill="none" />
      <polyline points="600,58 600,104" className="peak-inner-stroke" fill="none" />
      <polyline points="34,58 0,104" className="peak-inner-stroke" fill="none" />
      <polyline points="1166,58 1200,104" className="peak-inner-stroke" fill="none" />
    </svg>
  );
}

export default function Iceberg() {
  const countries = about.countries || [];
  const facts = about.fun_facts || [];
  const [factIndex, setFactIndex] = useState(null);
  const [factRound, setFactRound] = useState(0);

  const [pubQuery, setPubQuery] = useState('');
  const [pubYear, setPubYear] = useState('all');

  const [bookStatus, setBookStatus] = useState('all');

  const pickFact = () => {
    if (!facts.length) return;
    let next = Math.floor(Math.random() * facts.length);
    if (facts.length > 1 && next === factIndex) next = (next + 1) % facts.length;
    setFactIndex(next);
    setFactRound((n) => n + 1);
  };

  const stats = [
    { value: publications.length, label: 'Publications', suffix: 'papers' },
    { value: projects.length, label: 'Projects', suffix: 'shipped' },
    { value: countries.length, label: 'Countries visited', flags: countries },
  ];

  const pubYears = useMemo(
    () => [...new Set(publications.map((paper) => paper.year))].sort((a, b) => b - a),
    [],
  );

  const filteredPubs = publications.filter((paper) => {
    const matchesYear = pubYear === 'all' || String(paper.year) === String(pubYear);
    const haystack = [paper.title, paper.venue, (paper.authors || []).join(' '), (paper.tags || []).join(' ')]
      .join(' ')
      .toLowerCase();
    return matchesYear && haystack.includes(pubQuery.toLowerCase());
  });

  const bookCounts = {
    all: books.length,
    reading: books.filter((book) => readingStatus(book.status).key === 'reading').length,
    completed: books.filter((book) => readingStatus(book.status).key === 'completed').length,
    planned: books.filter((book) => readingStatus(book.status).key === 'planned').length,
  };

  const visibleBookFilters = bookFilters.filter(
    (filter) => filter.key === 'all' || bookCounts[filter.key] > 0,
  );

  const filteredBooks = books.filter(
    (book) => bookStatus === 'all' || readingStatus(book.status).key === bookStatus,
  );

  const stravaUrl = runsDoc.strava_url;
  const stravaReady = !isPlaceholder(stravaUrl);

  return (
    <div className="iceberg-world">
      {/* ==================== ABOVE WATER: ABOUT ==================== */}
      <div id="about" className="iceberg-surface">
        <SkyDecor />
        <div className="container surface-topbar">
          <a href="#about" className="brand" aria-label={`${site.name} — surface`}>
            <span className="brand__mark" aria-hidden="true"><span /></span>
            <span className="brand__text">
              <strong>{site.short_name || site.name}</strong>
              <small>research · running · books</small>
            </span>
          </a>
          <span className="surface-topbar__elevation mono">0m · tip of the iceberg</span>
        </div>

        <section className="hero container">
          <div className="hero__copy">
            <div className="hero__status">
              <Badge tone="online">👋 open to collaborate</Badge>
              <span className="hero__location">{site.location}</span>
            </div>
            <p className="hero__eyebrow">Doctoral Researcher</p>
            <h1 className="hero__title">
              Hi, I&apos;m <span>{site.short_name || site.name}</span>.
            </h1>
            <p className="hero__subtitle">{site.subtitle}</p>
            <p className="hero__summary">{cv.summary}</p>
            <div className="hero__actions">
              <a href="#publications" className="btn btn--primary">
                Dive into research <Icon name="chevronDown" size={16} />
              </a>
              <a href="#contact" className="btn btn--ghost">
                Contacts <Icon name="mail" size={16} />
              </a>
            </div>
            <div className="hero__socials">
              {socials.slice(0, 4).map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                >
                  <Icon name={social.icon} size={16} />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <div className="portrait-frame">
              <img src={site.profile_image} alt={`Portrait of ${site.name}`} />
            </div>
            <div className="hero__chips">
              <div className="hero__chip"><span>✍️ Right now</span><strong>3D scene graphs</strong></div>
              <div className="hero__chip"><span>📍 Based in</span><strong>{site.location}</strong></div>
              <div className="hero__chip"><span>🎯 Offline</span><strong>Books &amp; badminton</strong></div>
            </div>
          </div>
        </section>

        <section className="container stats-strip" aria-label="At a glance">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{String(stat.value).padStart(2, '0')}</strong>
              <span>{stat.label}</span>
              {stat.flags?.length ? (
                <small className="stat__flags">
                  {stat.flags.map((flag, i) => (
                    <span key={`${flag}-${i}`} title={flag} aria-label={flag} role="img">
                      {flag}
                    </span>
                  ))}
                </small>
              ) : (
                <small>{stat.suffix}</small>
              )}
            </div>
          ))}
        </section>

        <section className="surface-crest">
          <div className="container surface-crest__copy">
            <div className="section">
              <SectionHead kicker="a little about me" title="About" />
              <div className="prose-panel">
                <Markdown>{about.body}</Markdown>
              </div>
            </div>

            <div className="section surface-news">
              <SectionHead
                kicker="what's new"
                title="Latest news"
                action={<a href="#publications" className="btn btn--ghost">Publications <Icon name="arrowRight" size={16} /></a>}
              />
              <div className="news-grid">
                {news.map((item) => (
                  <article className="news-card" key={item.slug}>
                    <div className="news-card__top">
                      <Badge tone="outline">{item.category || 'update'}</Badge>
                      <time dateTime={item.date}>{formatDate(item.date)}</time>
                    </div>
                    <h3>{item.title}</h3>
                    <Markdown>{item.body}</Markdown>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-crest__berg">
            <div className="berg-stage">
              <div className="berg-stage__bubble">
                <FunFactBubble
                  fact={factIndex === null ? null : facts[factIndex]}
                  round={factRound}
                  onNext={pickFact}
                />
              </div>
              <div className="berg-stage__penguin">
                <Mascot page="main" onClick={pickFact} label="Show a random fun fact" />
              </div>
              <IcebergPeakArt />
            </div>
          </div>
        </section>
      </div>

      {/* ==================== WATERLINE TRANSITION ==================== */}
      <Waterline />

      {/* ==================== UNDERWATER ICEBERG ==================== */}
      <div className="iceberg-underwater">
        <div className="iceberg-underwater__mesh" aria-hidden="true">
          <svg viewBox="0 0 1440 2400" preserveAspectRatio="none">
            <polygon points="180,0 1260,0 1350,420 1180,1040 1220,1680 780,2360 320,1740 120,1080 140,440" className="ice-body ice-body--main" />
            <polygon points="720,0 1260,0 1350,420 820,680" className="ice-body ice-body--facet" />
            <polygon points="180,0 720,0 820,680 140,440" className="ice-body ice-body--light" />
            <polygon points="140,440 820,680 1180,1040 120,1080" className="ice-body ice-body--facet-b" />
            <polygon points="120,1080 1180,1040 1220,1680 320,1740" className="ice-body ice-body--facet" />
            <polygon points="320,1740 1220,1680 780,2360" className="ice-body ice-body--facet-b" />
            <polyline
              points="180,0 140,440 120,1080 320,1740 780,2360 1220,1680 1180,1040 1350,420 1260,0"
              className="ice-body__outline"
              fill="none"
            />
            <polyline points="720,0 820,680 320,1740" className="ice-body__ridge" fill="none" />
            <polyline points="820,680 1180,1040 780,2360" className="ice-body__ridge" fill="none" />
          </svg>
        </div>

        {/* ---------- -60m: Publications ---------- */}
        <section id="publications" className="container iceberg-section">
          <SectionDepthHeader
            depth="-60m"
            kicker="papers & preprints"
            title="Publications"
            mascotPage="publications"
          >
            {pages.publications?.body && <Markdown>{pages.publications.body}</Markdown>}
          </SectionDepthHeader>

          <div className="filter-bar">
            <label className="search-field">
              <Icon name="search" size={16} />
              <input
                type="search"
                value={pubQuery}
                onChange={(event) => setPubQuery(event.target.value)}
                placeholder="Search titles, authors, topics..."
                aria-label="Search publications"
              />
            </label>
            <div className="chip-group" role="group" aria-label="Filter by year">
              {['all', ...pubYears].map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`chip ${pubYear === option ? 'is-active' : ''}`}
                  onClick={() => setPubYear(option)}
                >
                  {option === 'all' ? 'All years' : option}
                </button>
              ))}
            </div>
          </div>

          {filteredPubs.length === 0 ? (
            <EmptyState title="No publications found" description="Try a different search or year." />
          ) : (
            pubYears
              .filter((groupYear) => filteredPubs.some((paper) => paper.year === groupYear))
              .map((groupYear) => (
                <div className="year-group" key={groupYear}>
                  <div className="year-group__marker">
                    <span className="mono">[{groupYear}]</span>
                  </div>
                  <div className="publication-list">
                    {filteredPubs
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
                            <h3>{paper.title}</h3>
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
                </div>
              ))
          )}

          <div className="note-panel">
            <Icon name="spark" size={18} />
            <p>
              Full citation list and citation counts are available on{' '}
              <a href={site.google_scholar_url} target="_blank" rel="noopener noreferrer">Google Scholar</a>.
            </p>
          </div>
        </section>

        {/* ---------- -180m: Projects ---------- */}
        <section id="projects" className="container iceberg-section">
          <SectionDepthHeader
            depth="-180m"
            kicker="things I've built"
            title="Projects"
            mascotPage="projects"
          >
            {pages.projects?.body && <Markdown>{pages.projects.body}</Markdown>}
          </SectionDepthHeader>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <div className="project-card__top">
                  <span className="project-card__icon">
                    <Icon name={categoryIcon[project.category] || 'spark'} size={22} />
                  </span>
                  <Badge tone="outline">{project.category}</Badge>
                  <span className="mono">{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <Markdown>{project.body}</Markdown>
                <Tags items={project.tags} />
                <div className="link-row">
                  {project.url && <ButtonLink href={project.url} icon="arrowUpRight">Website</ButtonLink>}
                  {project.github && <ButtonLink href={project.github} icon="github">Source</ButtonLink>}
                  {project.video && <ButtonLink href={project.video} icon="play">Demo</ButtonLink>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- -340m: CV / Experience ---------- */}
        <section id="cv" className="container iceberg-section">
          <div className="iceberg-cv-head">
            <SectionDepthHeader
              depth="-340m"
              kicker="the journey so far"
              title="Experience"
              mascotPage="cv"
            >
              {pages.cv?.body && <Markdown>{pages.cv.body}</Markdown>}
              {cv.summary && <p className="page-header__note">{cv.summary}</p>}
            </SectionDepthHeader>
            <ButtonLink href={site.cv_pdf} icon="download" variant="primary">Download PDF</ButtonLink>
          </div>

          <div className="iceberg-subsection">
            <SectionHead kicker="where I have been" title="Experience" />
            <Timeline items={cv.experience} variant="experience" />
          </div>

          <div className="iceberg-subsection">
            <SectionHead kicker="education" title="Education" />
            <Timeline items={cv.education} variant="education" />
          </div>

          <div className="iceberg-subsection">
            <SectionHead kicker="toolkit" title="Skills" />
            <div className="skill-grid">
              {(cv.skills || []).map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-card__head">
                    <Icon name="code" size={16} />
                    <h3>{skill.name}</h3>
                  </div>
                  <p>{skill.keywords}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="two-column iceberg-subsection">
            <div>
              <SectionHead kicker="languages" title="Languages" />
              <div className="simple-list">
                {(cv.languages || []).map((language) => (
                  <div className="simple-list__row" key={language.name}>
                    <strong>{language.name}</strong>
                    <Badge tone="outline">{language.level}</Badge>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHead kicker="references" title="References" />
              <div className="simple-list">
                {(cv.references || []).map((reference) => (
                  <div className="simple-list__row" key={reference.name}>
                    <strong>{reference.name}</strong>
                    <a href={`mailto:${reference.email}`} className="inline-link">{reference.email}</a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- -540m: Reading List (compact: name, author, rating) ---------- */}
        <section id="reading" className="container iceberg-section">
          <SectionDepthHeader
            depth="-540m"
            kicker="beneath the surface · reading"
            title="Reading List"
            mascotPage="reading"
          >
            {pages.reading?.body && <Markdown>{pages.reading.body}</Markdown>}
          </SectionDepthHeader>

          <div className="reading-filter-row" role="group" aria-label="Filter by reading status">
            {visibleBookFilters.map((filter) => (
              <button
                type="button"
                key={filter.key}
                className={`chip chip--sm ${bookStatus === filter.key ? 'is-active' : ''}`}
                onClick={() => setBookStatus(filter.key)}
              >
                {filter.label}
                <span className="chip__count">{bookCounts[filter.key]}</span>
              </button>
            ))}
          </div>

          {filteredBooks.length === 0 ? (
            <EmptyState title="Nothing on this shelf yet" description="Try clearing a filter." />
          ) : (
            <div className="reading-compact-grid">
              {filteredBooks.map((book) => (
                <article className="reading-compact-item" key={book.slug}>
                  <h3 className="reading-compact-item__title">{book.title}</h3>
                  <div className="reading-compact-item__meta">
                    <span className="reading-compact-item__author">{book.author}</span>
                    {book.rating && <StarRating rating={book.rating} size="sm" />}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* ---------- -720m: Favorite Anime ---------- */}
        <section id="anime" className="container iceberg-section">
          <SectionDepthHeader
            depth="-720m"
            kicker="beneath the surface · anime"
            title="Favorite Anime"
            mascotPage="anime"
          />

          {anime.length === 0 ? (
            <EmptyState title="No anime listed yet" description="Add titles in content/pages/anime.md." />
          ) : (
            <ul className="anime-compact-list">
              {anime.map((item) => (
                <li
                  className="anime-compact-item"
                  key={item.slug}
                  style={{ '--anime-hue': 290 + (hashHue(item.title) % 65) }}
                >
                  <span className="anime-compact-item__dot" aria-hidden="true">
                    <Icon name="tv" size={16} />
                  </span>
                  <span className="anime-compact-item__title">{item.title}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ---------- -860m: Sports & Training ---------- */}
        <section id="sports" className="container iceberg-section">
          <SectionDepthHeader
            depth="-860m"
            kicker="beneath the surface · sports"
            title="Sports & Training"
            mascotPage="sports"
          >
            {pages.sports?.body && <Markdown>{pages.sports.body}</Markdown>}
          </SectionDepthHeader>

          <div className="sports-compact">
            <div className="athlete-bar__strava">
              <div className="athlete-bar__icon"><Icon name="strava" size={26} /></div>
              <div>
                <Badge tone={stravaReady ? 'accent' : 'muted'}>
                  {stravaReady ? 'STRAVA' : 'STRAVA LINK PENDING'}
                </Badge>
                <h3>Track the miles</h3>
                <p>
                  {stravaReady
                    ? 'Follow my runs, rides and training log on Strava.'
                    : 'Add your Strava profile URL in content/sports/runs.md to activate this card.'}
                </p>
              </div>
              {stravaReady && (
                <ButtonLink href={stravaUrl} icon="arrowUpRight" variant="primary">
                  Open Strava
                </ButtonLink>
              )}
            </div>

            {runsDoc.body && (
              <div className="prose-panel">
                <Markdown>{runsDoc.body}</Markdown>
              </div>
            )}
          </div>
        </section>

        {/* ---------- -1000m: Bottom of the Iceberg — Contacts ---------- */}
        <footer id="contact" className="iceberg-abyss">
          <div className="container">
            <div className="iceberg-abyss__card">
              <div className="iceberg-abyss__lead">
                <div className="section-kicker">
                  <span className="depth-pill">-1000m</span>
                  <span>bottom of the iceberg · contacts</span>
                </div>
                <h2>Let&apos;s connect</h2>
                <p>
                  Reach out for robotics research collaborations, PhD chats, or a friendly game of badminton.
                </p>
                <div className="iceberg-abyss__actions">
                  {site.email && (
                    <ButtonLink href={`mailto:${site.email}`} icon="mail" variant="primary">
                      {site.email}
                    </ButtonLink>
                  )}
                  {site.cv_pdf && (
                    <ButtonLink href={site.cv_pdf} icon="download">
                      Download CV
                    </ButtonLink>
                  )}
                </div>
              </div>

              <div className="iceberg-abyss__links">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="abyss-link"
                  >
                    <Icon name={social.icon} size={18} />
                    <span>{social.label}</span>
                    <Icon name="arrowUpRight" size={14} className="abyss-link__arrow" />
                  </a>
                ))}
                {stravaReady && (
                  <a
                    href={stravaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="abyss-link"
                  >
                    <Icon name="strava" size={18} />
                    <span>Strava</span>
                    <Icon name="arrowUpRight" size={14} className="abyss-link__arrow" />
                  </a>
                )}
              </div>
            </div>

            <div className="iceberg-abyss__bottom">
              <span>© {new Date().getFullYear()} {site.name} · {site.location}</span>
              <span>{site.footer_text}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
