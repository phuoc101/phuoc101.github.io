import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, ButtonLink, SectionHead, Tags } from '../components/UI';
import { about, books, cv, news, projects, publications, site } from '../lib/content';
import { formatDate } from '../lib/helpers';

const mascotQuotes = [
  'hi! 🐾 (＾▽＾)',
  'fetch(papers) 🎾 ✨',
  'let’s run! 🏃 💨',
  'PhD doggo 🎓 ✦',
  'sugoi! ✨ 🐾',
];

const socials = [
  { label: 'GitHub', icon: 'github', url: site.github_url },
  { label: 'Scholar', icon: 'scholar', url: site.google_scholar_url },
  { label: 'LinkedIn', icon: 'linkedin', url: site.linkedin_url },
  { label: 'Email', icon: 'mail', url: site.email ? `mailto:${site.email}` : null },
].filter((social) => social.url);

export default function Home() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const finished = books.filter((book) => book.status === 'completed').length;

  const stats = [
    { value: publications.length, label: 'Publications', suffix: 'papers' },
    { value: projects.length, label: 'Projects', suffix: 'shipped' },
    { value: finished, label: 'Books read', suffix: 'and counting' },
  ];

  return (
    <>
      <section className="hero container">
        <div className="hero__copy">
          <div className="hero__status">
            <Badge tone="online">👋 open to collaborate</Badge>
            <span className="hero__location">{site.location}</span>
          </div>
          <p className="hero__eyebrow">Robotics researcher · runner · reader</p>
          <div className="hero__title-row">
            <h1 className="hero__title">
              Hi, I&apos;m <span>{site.short_name || site.name}</span>.
            </h1>
            <Mascot page="main" />
          </div>
          <p className="hero__subtitle">{site.subtitle}</p>
          <p className="hero__summary">{cv.summary}</p>
          <div className="hero__actions">
            <ButtonLink to="/publications" variant="primary" icon="arrowUpRight">
              View publications
            </ButtonLink>
            <ButtonLink to="/other/reading" icon="book">Explore the other side</ButtonLink>
          </div>
          <div className="hero__socials">
            {socials.map((social) => (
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
            <button
              type="button"
              className="mascot-badge"
              onClick={() => setQuoteIdx((i) => (i + 1) % mascotQuotes.length)}
              aria-label={`Border Collie mascot saying: ${mascotQuotes[quoteIdx]}. Click to hear more!`}
              title="Meet the lab's border collie mascot! Click me 🐾"
            >
              <span className="mascot-badge__bubble">{mascotQuotes[quoteIdx]}</span>
              <img
                src="/assets/img/mascot-border-collie-cropped.webp"
                alt="Border Collie Mascot waving"
                className="mascot-badge__img"
                width="96"
                height="124"
              />
            </button>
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
            <small>{stat.suffix}</small>
          </div>
        ))}
      </section>

      <section className="container section">
        <SectionHead kicker="a little about me" title="About" />
        <div className="prose-panel">
          <Markdown>{about.body}</Markdown>
        </div>
      </section>

      <section className="container section">
        <SectionHead
          kicker="what's new"
          title="Latest news"
          action={<ButtonLink to="/publications" icon="arrowRight">All publications</ButtonLink>}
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
      </section>

      <section className="container section">
        <SectionHead
          kicker="featured papers"
          title="Selected publications"
          action={<ButtonLink to="/publications" icon="arrowRight">View all</ButtonLink>}
        />
        <div className="selected-list">
          {publications.filter((paper) => paper.selected).map((paper) => (
            <Link to="/publications" className="selected-row" key={paper.slug}>
              <Badge tone="accent">{paper.abbr}</Badge>
              <div className="selected-row__body">
                <h3>{paper.title}</h3>
                <p>{paper.authors?.join(' · ')}</p>
              </div>
              <span className="mono">{paper.year}</span>
              <Icon name="arrowUpRight" size={18} />
            </Link>
          ))}
        </div>
        <Tags items={publications.flatMap((paper) => paper.tags || []).filter((tag, i, arr) => arr.indexOf(tag) === i)} />
      </section>
    </>
  );
}
