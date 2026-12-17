import { useEffect, useMemo, useState } from "react";
import Icon from "../components/Icon";
import Markdown from "../components/Markdown";
import { Badge, ButtonLink, EmptyState, SectionHead, StarRating, Tags } from "../components/UI";
import { about, anime, books, cv, news, pages, projects, selectedPublications, site } from "../lib/content";
import { formatDate, hashHue, parseRating, readingStatus } from "../lib/helpers";

const socials = [
  { label: "CV", icon: "download", url: site.cv_pdf, download: true, ariaLabel: "Download CV as PDF" },
  { label: "GitHub", icon: "github", url: site.github_url },
  { label: "Scholar", icon: "scholar", url: site.google_scholar_url },
  { label: "LinkedIn", icon: "linkedin", url: site.linkedin_url },
  { label: "ORCID", icon: "file", url: site.orcid_url },
  { label: "Email", icon: "mail", url: site.email ? `mailto:${site.email}` : null },
].filter((social) => social.url);

const categoryIcon = {
  Robotics: "route",
  "Machine Learning": "activity",
  Competition: "trophy",
};

const bookFilters = [
  { key: "all", label: "All" },
  { key: "reading", label: "Reading" },
  { key: "completed", label: "Completed" },
  { key: "planned", label: "Planned" },
];

const isPlaceholder = (value) => !value || /your_|example|placeholder/i.test(value);

function SectionDepthHeader({ depth, kicker, title, children }) {
  return (
    <div className="iceberg-section__header">
      <div className="section-kicker">
        <span className="depth-pill">{depth}</span>
        <span>{kicker}</span>
      </div>
      <div className="page-headline">
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Waterline() {
  return (
    <div className="iceberg-waterline" aria-hidden="true">
      <svg className="iceberg-waterline__waves" viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path className="wave wave--back" d="M0,48 C220,18 460,78 720,44 C980,12 1210,74 1440,42 L1440,110 L0,110 Z" />
        <path className="wave wave--foam" d="M0,62 C260,92 520,32 760,60 C1020,88 1240,34 1440,62" fill="none" />
        <path className="wave wave--front" d="M0,64 C260,94 520,34 760,62 C1020,90 1240,36 1440,64 L1440,110 L0,110 Z" />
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
      <defs>
        <linearGradient id="peak-snow-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="peak-stop-snow-a" />
          <stop offset="60%" className="peak-stop-snow-b" />
          <stop offset="100%" className="peak-stop-snow-c" />
        </linearGradient>
        <linearGradient id="peak-ice-lit-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="peak-stop-lit-a" />
          <stop offset="45%" className="peak-stop-lit-b" />
          <stop offset="100%" className="peak-stop-lit-c" />
        </linearGradient>
        <linearGradient id="peak-ice-mid-grad" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" className="peak-stop-mid-a" />
          <stop offset="50%" className="peak-stop-mid-b" />
          <stop offset="100%" className="peak-stop-mid-c" />
        </linearGradient>
        <linearGradient id="peak-ice-facet-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="peak-stop-facet-a" />
          <stop offset="55%" className="peak-stop-facet-b" />
          <stop offset="100%" className="peak-stop-facet-c" />
        </linearGradient>
        <linearGradient id="peak-ice-right-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" className="peak-stop-right-a" />
          <stop offset="55%" className="peak-stop-right-b" />
          <stop offset="100%" className="peak-stop-right-c" />
        </linearGradient>
      </defs>

      {/* Jagged ice mass rising from the waterline */}
      <path
        d="M 0,260 L 36,216 L 64,196 L 84,164 L 128,150 L 158,112 L 196,98 L 228,64 L 264,52 L 296,24 L 326,14 L 356,40 L 386,52 L 418,82 L 456,74 L 494,100 L 534,94 L 572,120 L 614,114 L 652,140 L 696,130 L 740,150 L 784,140 L 826,156 L 866,130 L 902,112 L 934,66 L 962,58 L 992,82 L 1024,96 L 1058,120 L 1094,132 L 1128,158 L 1162,178 L 1200,200 L 1200,260 Z"
        className="peak-base"
      />

      {/* Sunlit and shadowed ice faces */}
      <path
        d="M 0,260 L 36,216 L 64,196 L 84,164 L 128,150 L 158,112 L 196,98 L 228,64 L 264,52 L 296,24 L 326,14 L 356,58 L 326,148 L 288,260 Z"
        className="peak-ice-lit"
      />
      <path
        d="M 326,14 L 356,40 L 386,52 L 418,82 L 456,74 L 494,100 L 534,94 L 572,120 L 614,114 L 592,170 L 566,260 L 288,260 L 326,148 L 356,58 Z"
        className="peak-ice-mid"
      />
      <path
        d="M 614,114 L 652,140 L 696,130 L 740,150 L 784,140 L 826,156 L 866,130 L 902,112 L 872,186 L 848,260 L 566,260 L 592,170 Z"
        className="peak-ice-facet"
      />
      <path
        d="M 902,112 L 934,66 L 962,58 L 992,82 L 1024,96 L 1058,120 L 1094,132 L 1128,158 L 1162,178 L 1200,200 L 1200,260 L 848,260 L 872,186 Z"
        className="peak-ice-right"
      />

      {/* Shadowed facets and crevasses */}
      <path
        d="M 326,14 L 356,40 L 386,52 L 418,82 L 456,74 L 494,100 L 476,158 L 452,260 L 380,260 L 420,150 L 400,84 L 356,58 Z"
        className="peak-ice-shade"
      />
      <path
        d="M 614,114 L 652,140 L 696,130 L 740,150 L 784,140 L 826,156 L 866,130 L 902,112 L 872,186 L 848,260 L 760,260 L 786,176 L 764,138 L 700,146 L 660,160 L 610,180 Z"
        className="peak-ice-shade-soft"
      />
      <path
        d="M 934,66 L 962,58 L 992,82 L 1024,96 L 1058,120 L 1094,132 L 1128,158 L 1162,178 L 1200,200 L 1200,260 L 1094,260 L 1104,180 L 1044,152 L 992,130 L 962,100 L 950,82 Z"
        className="peak-ice-deep"
      />
      <path d="M 0,260 L 36,216 L 64,196 L 84,164 L 128,150 L 152,192 L 180,260 Z" className="peak-ice-shade-soft" />

      {/* Irregular snow cap */}
      <path
        d="M 84,164 L 128,150 L 158,112 L 196,98 L 228,64 L 264,52 L 296,24 L 326,14 L 356,40 L 386,52 L 418,82 L 456,74 L 494,100 L 534,94 L 572,120 L 614,114 L 652,140 L 696,130 L 740,150 L 784,140 L 826,156 L 866,130 L 902,112 L 934,66 L 962,58 L 992,82 L 1024,96 L 1058,120 L 1034,124 L 1010,108 L 986,114 L 960,100 L 936,112 L 912,104 L 886,134 L 862,140 L 840,162 L 812,148 L 788,158 L 762,146 L 738,160 L 710,144 L 684,150 L 656,140 L 634,124 L 608,132 L 582,118 L 556,124 L 528,104 L 502,116 L 474,88 L 448,98 L 420,90 L 398,72 L 374,64 L 350,62 L 328,40 L 310,56 L 292,46 L 276,74 L 256,70 L 236,98 L 212,98 L 190,126 L 166,128 L 146,156 L 120,162 Z"
        className="peak-snow"
      />

      {/* Cool shadow on the snow's right-facing slopes */}
      <path
        d="M 614,114 L 652,140 L 696,130 L 740,150 L 784,140 L 826,156 L 866,130 L 902,112 L 886,134 L 862,140 L 840,162 L 812,148 L 788,158 L 762,146 L 738,160 L 710,144 L 684,150 L 656,140 L 634,124 L 608,132 L 582,118 L 556,124 L 528,104 L 502,116 L 474,88 L 448,98 L 420,90 L 398,72 L 374,64 L 350,62 L 356,40 L 386,52 L 418,82 L 456,74 L 494,100 L 534,94 L 572,120 Z"
        className="peak-snow-shade"
      />

      {/* Ridge lines and crevasse details */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 326,14 L 356,58 L 326,148 L 288,260" className="peak-ridge-light" />
        <path d="M 614,114 L 592,170 L 566,260" className="peak-ridge-soft" />
        <path d="M 902,112 L 872,186 L 848,260" className="peak-ridge-soft" />
        <path d="M 494,100 L 480,152 L 462,230" className="peak-crevasse" />
        <path d="M 740,150 L 758,196 L 762,250" className="peak-crevasse" />
        <path d="M 1024,96 L 992,148 L 972,224" className="peak-crevasse-deep" />
        <path d="M 196,98 L 176,132 L 148,168" className="peak-crevasse-light" />
      </g>
      <path
        d="M 326,14 L 356,40 L 386,52 L 418,82 L 456,74 L 494,100 L 534,94 L 572,120 L 614,114 L 652,140 L 696,130 L 740,150 L 784,140 L 826,156 L 866,130 L 902,112 L 934,66 L 962,58 L 992,82 L 1024,96 L 1058,120"
        className="peak-rim-light"
        fill="none"
      />
    </svg>
  );
}

export default function Iceberg() {
  const [pubQuery, setPubQuery] = useState("");
  const [pubYear, setPubYear] = useState("all");

  const [bookStatus, setBookStatus] = useState("all");
  const [showAllBooks, setShowAllBooks] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightbox(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  const pubYears = useMemo(() => [...new Set(selectedPublications.map((paper) => paper.year))].sort((a, b) => b - a), []);

  const filteredPubs = selectedPublications.filter((paper) => {
    const matchesYear = pubYear === "all" || String(paper.year) === String(pubYear);
    const haystack = [paper.title, paper.venue, (paper.authors || []).join(" "), (paper.tags || []).join(" ")].join(" ").toLowerCase();
    return matchesYear && haystack.includes(pubQuery.toLowerCase());
  });

  const bookCounts = {
    all: books.length,
    reading: books.filter((book) => readingStatus(book.status).key === "reading").length,
    completed: books.filter((book) => readingStatus(book.status).key === "completed").length,
    planned: books.filter((book) => readingStatus(book.status).key === "planned").length,
  };

  const visibleBookFilters = bookFilters.filter((filter) => filter.key === "all" || bookCounts[filter.key] > 0);

  const filteredBooks = books.filter((book) => bookStatus === "all" || readingStatus(book.status).key === bookStatus);

  // Collapsed view: whatever is being read right now plus the four best-rated books.
  const ratingScore = (book) => {
    const parsed = parseRating(book.rating);
    return parsed ? parsed.value / parsed.max : -1;
  };
  const currentBooks = books.filter((book) => readingStatus(book.status).key === "reading");
  const topBooks = books
    .filter((book) => readingStatus(book.status).key !== "reading" && ratingScore(book) >= 0)
    .sort((a, b) => ratingScore(b) - ratingScore(a))
    .slice(0, 4);
  const featuredBooks = [...currentBooks, ...topBooks];
  const listedBooks = showAllBooks ? filteredBooks : featuredBooks;

  const stravaUrl = site.strava;
  const stravaReady = !isPlaceholder(stravaUrl);

  return (
    <div className="iceberg-world">
      {/* ==================== ABOVE WATER: ABOUT ==================== */}
      <div id="about" className="iceberg-surface">
        <SkyDecor />
        <div className="container surface-topbar">
          <a href="#about" className="brand" aria-label={`${site.name} — surface`}>
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 32.608459 33.887225" focusable="false">
                <ellipse cx="16.30423" cy="16.943613" rx="16.30423" ry="16.943613" fill="#1b1d33" />
                <path
                  d="m 16.30423,8.9513434 c -7.0331973,0 -11.8285597,4.4756706 -11.8285597,10.7096416 0,6.393816 4.9552074,10.709642 11.8285597,10.709642 6.873352,0 11.828559,-4.315826 11.828559,-10.709642 0,-6.233971 -4.795362,-10.7096416 -11.828559,-10.7096416 z"
                  fill="#ffffff"
                />
                <circle cx="10.869487" cy="17.902685" r="2.5575264" fill="#1b1d33" />
                <circle cx="21.738972" cy="17.902685" r="2.5575264" fill="#1b1d33" />
                <circle cx="11.668714" cy="17.103458" r="0.799227" fill="#ffffff" />
                <circle cx="22.5382" cy="17.103458" r="0.799227" fill="#ffffff" />
                <path d="m 12.947477,21.259439 h 6.713506 l -3.356753,5.91428 z" fill="#ffa62b" />
              </svg>
            </span>
            <span className="brand__text">
              <strong>{site.short_name || site.name}</strong>
              <small>research · robotics & ai · life</small>
            </span>
          </a>
          <span className="surface-topbar__elevation mono">0m · tip of the iceberg</span>
        </div>

        <section className="hero container">
          <div className="hero__copy">
            <div className="hero__status">
              <Badge tone="online">👋 open to research internships and collaborations</Badge>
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
              {socials.slice(0, 5).map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className={social.download ? "hero__cv" : undefined}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  download={social.download ? "" : undefined}
                  aria-label={social.ariaLabel || social.label}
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
          </div>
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
                action={
                  <a href="#publications" className="btn btn--ghost">
                    Publications <Icon name="arrowRight" size={16} />
                  </a>
                }
              />
              <div className="news-grid">
                {news.map((item) => (
                  <article className="news-card" key={item.slug}>
                    <div className="news-card__top">
                      <Badge tone="outline">{item.category || "update"}</Badge>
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
          <SectionDepthHeader depth="-60m" kicker="papers & preprints" title="Publications">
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
              {["all", ...pubYears].map((option) => (
                <button type="button" key={option} className={`chip ${pubYear === option ? "is-active" : ""}`} onClick={() => setPubYear(option)}>
                  {option === "all" ? "All years" : option}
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
                        <article className={`publication-card ${paper.preview ? "" : "publication-card--no-image"}`.trim()} key={paper.slug}>
                          {paper.preview && (
                            <button
                              type="button"
                              className="publication-card__preview"
                              onClick={() => setLightbox({ src: paper.preview, title: paper.title })}
                              aria-label={`Expand figure for ${paper.title}`}
                            >
                              <img src={paper.preview} alt={`Figure for ${paper.title}`} loading="lazy" />
                            </button>
                          )}
                          <div className="publication-card__content">
                            <div className="publication-card__labels">
                              <Badge tone="accent">{paper.abbr || paper.type}</Badge>
                              {paper.type && (
                                <Badge tone="outline" className="publication-card__type">
                                  {paper.type}
                                </Badge>
                              )}
                            </div>
                            <h3>{paper.title}</h3>
                            <p className="publication-card__authors">{paper.authors?.join(" · ")}</p>
                            <p className="publication-card__venue">{paper.venue}</p>
                            <Tags items={paper.tags} limit={4} />
                            <details className="disclosure">
                              <summary>Abstract</summary>
                              <Markdown>{paper.body}</Markdown>
                            </details>
                            <div className="link-row">
                              {paper.pdf && (
                                <ButtonLink href={paper.pdf} icon="file">
                                  PDF
                                </ButtonLink>
                              )}
                              {paper.code && (
                                <ButtonLink href={paper.code} icon="code">
                                  Code
                                </ButtonLink>
                              )}
                              {paper.video && (
                                <ButtonLink href={paper.video} icon="play">
                                  Video
                                </ButtonLink>
                              )}
                              {paper.dataset && (
                                <ButtonLink href={paper.dataset} icon="download">
                                  Dataset
                                </ButtonLink>
                              )}
                              {paper.poster && (
                                <ButtonLink href={paper.poster} icon="file">
                                  Poster
                                </ButtonLink>
                              )}
                              {paper.doi && (
                                <ButtonLink href={`https://doi.org/${paper.doi}`} icon="arrowUpRight">
                                  DOI
                                </ButtonLink>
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
              Full citation list and citation counts are available on{" "}
              <a href={site.google_scholar_url} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
              .
            </p>
          </div>
        </section>

        {/* ---------- -180m: Projects ---------- */}
        <section id="projects" className="container iceberg-section">
          <SectionDepthHeader depth="-180m" kicker="things I've built" title="Projects">
            {pages.projects?.body && <Markdown>{pages.projects.body}</Markdown>}
          </SectionDepthHeader>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.slug}>
                <div className="project-card__top">
                  <span className="project-card__icon">
                    <Icon name={categoryIcon[project.category] || "spark"} size={22} />
                  </span>
                  <Badge tone="outline">{project.category}</Badge>
                  <span className="mono">{project.year}</span>
                </div>
                <h3>{project.title}</h3>
                <Markdown>{project.body}</Markdown>
                <Tags items={project.tags} />
                <div className="link-row">
                  {project.url && (
                    <ButtonLink href={project.url} icon="arrowUpRight">
                      Website
                    </ButtonLink>
                  )}
                  {project.github && (
                    <ButtonLink href={project.github} icon="github">
                      Source
                    </ButtonLink>
                  )}
                  {project.video && (
                    <ButtonLink href={project.video} icon="play">
                      Demo
                    </ButtonLink>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Intro to the personal zone ---------- */}
        <section id="beneath" className="container iceberg-section beneath-intro-section">
          <div className="beneath-intro">
            <h2>{pages.beneath?.title || "Beneath the surface"}</h2>
            {pages.beneath?.body && <Markdown>{pages.beneath.body}</Markdown>}
            <div className="beneath-intro__chips">
              <a href="#reading" className="chip chip--sm">
                <Icon name="book" size={14} /> Reading
              </a>
              <a href="#anime" className="chip chip--sm">
                <Icon name="tv" size={14} /> Anime
              </a>
              <a href="#sports" className="chip chip--sm">
                <Icon name="activity" size={14} /> Sports
              </a>
            </div>
          </div>
        </section>

        {/* ---------- -540m: Reading List (compact: name, author, rating) ---------- */}
        <section id="reading" className="container iceberg-section">
          <SectionDepthHeader depth="-540m" kicker="beneath the surface · reading" title="Reading List">
            {pages.reading?.body && <Markdown>{pages.reading.body}</Markdown>}
          </SectionDepthHeader>

          {showAllBooks && (
            <div className="reading-filter-row" role="group" aria-label="Filter by reading status">
              {visibleBookFilters.map((filter) => (
                <button
                  type="button"
                  key={filter.key}
                  className={`chip chip--sm ${bookStatus === filter.key ? "is-active" : ""}`}
                  onClick={() => setBookStatus(filter.key)}
                >
                  {filter.label}
                  <span className="chip__count">{bookCounts[filter.key]}</span>
                </button>
              ))}
            </div>
          )}

          {listedBooks.length === 0 ? (
            <EmptyState title="Nothing on this shelf yet" description="Try clearing a filter." />
          ) : (
            <div className="reading-compact-grid">
              {listedBooks.map((book) => (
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

          {books.length > featuredBooks.length && (
            <button
              type="button"
              className="btn reading-toggle"
              aria-expanded={showAllBooks}
              onClick={() => {
                setShowAllBooks((open) => !open);
                setBookStatus("all");
              }}
            >
              {showAllBooks ? "Show fewer" : `Show full list (${books.length})`}
            </button>
          )}
        </section>

        {/* ---------- -720m: Favorite Anime ---------- */}
        <section id="anime" className="container iceberg-section">
          <SectionDepthHeader depth="-720m" kicker="beneath the surface · anime" title="Favorite Anime" />

          {anime.length === 0 ? (
            <EmptyState title="No anime listed yet" description="Add titles in content/pages/anime.md." />
          ) : (
            <ul className="anime-compact-list">
              {anime.map((item) => (
                <li className="anime-compact-item" key={item.slug} style={{ "--anime-hue": 290 + (hashHue(item.title) % 65) }}>
                  <span className="anime-compact-item__dot" aria-hidden="true">
                    <Icon name="tv" size={16} />
                  </span>
                  <span className="anime-compact-item__title">{item.title}</span>
                </li>
              ))}
            </ul>
          )}

          {pages.anime?.notes && (
            <p className="anime-notes">
              <Icon name="tv" size={15} /> <span>{pages.anime.notes}</span>
            </p>
          )}
        </section>

        {/* ---------- -860m: Sports & Training ---------- */}
        <section id="sports" className="container iceberg-section">
          <SectionDepthHeader depth="-860m" kicker="beneath the surface · sports" title="Sports & Training">
            {pages.sports?.body && <Markdown>{pages.sports.body}</Markdown>}
          </SectionDepthHeader>

          <div className="sports-compact">
            <div className="athlete-bar__strava">
              <div className="athlete-bar__icon">
                <Icon name="strava" size={26} />
              </div>
              <div>
                <Badge tone={stravaReady ? "accent" : "muted"}>{stravaReady ? "STRAVA" : "STRAVA LINK PENDING"}</Badge>
                <h3>Track the miles</h3>
                <p>
                  {stravaReady
                    ? "Follow my runs, rides and training log on Strava."
                    : "Add your Strava profile URL as `strava` in content/site.md to activate this card."}
                </p>
              </div>
              {stravaReady && (
                <ButtonLink href={stravaUrl} icon="arrowUpRight" variant="primary">
                  Open Strava
                </ButtonLink>
              )}
            </div>

            {pages.sports?.notes && (
              <div className="prose-panel sports-notes">
                <Markdown>{pages.sports.notes}</Markdown>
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
                <p>Reach out for research collaborations and chats about new ideas!.</p>
                <div className="iceberg-abyss__actions">
                  {site.email && (
                    <ButtonLink href={`mailto:${site.email}`} icon="mail" variant="primary">
                      {site.email}
                    </ButtonLink>
                  )}
                </div>
              </div>

              <div className="iceberg-abyss__links">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target={social.url.startsWith("http") ? "_blank" : undefined}
                    rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="abyss-link"
                  >
                    <Icon name={social.icon} size={18} />
                    <span>{social.label}</span>
                    <Icon name="arrowUpRight" size={14} className="abyss-link__arrow" />
                  </a>
                ))}
              </div>
            </div>

            <div className="iceberg-abyss__bottom">
              <span>
                © {new Date().getFullYear()} {site.name} · {site.location}
              </span>
              <span>{site.footer_text}</span>
            </div>
          </div>
        </footer>
      </div>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title || "Expanded figure"} onClick={() => setLightbox(null)}>
          <figure className="lightbox__panel" onClick={(event) => event.stopPropagation()}>
            <img className="lightbox__image" src={lightbox.src} alt={lightbox.title || "Publication figure"} />
            {lightbox.title && <figcaption className="lightbox__caption">{lightbox.title}</figcaption>}
          </figure>
          <button type="button" className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close expanded figure" autoFocus>
            <Icon name="close" size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
