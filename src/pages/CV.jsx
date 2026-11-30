import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, ButtonLink, MetaItem, SectionHead } from '../components/UI';
import { cv, pages, site } from '../lib/content';
import { formatRange } from '../lib/helpers';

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

export default function CVPage() {
  return (
    <div className="container page">
      <header className="page-header page-header--split">
        <div>
          <div className="section-kicker">the journey so far</div>
          <div className="page-headline">
            <h1>Experience</h1>
            <Mascot page="cv" />
          </div>
          <Markdown>{pages.cv?.body}</Markdown>
          <p className="page-header__note">{cv.summary}</p>
        </div>
        <ButtonLink href={site.cv_pdf} icon="download" variant="primary">Download PDF</ButtonLink>
      </header>

      <section className="section">
        <SectionHead kicker="where I have been" title="Experience" />
        <Timeline items={cv.experience} variant="experience" />
      </section>

      <section className="section">
        <SectionHead kicker="education" title="Education" />
        <Timeline items={cv.education} variant="education" />
      </section>

      <section className="section">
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
      </section>

      <div className="two-column">
        <section className="section">
          <SectionHead kicker="languages" title="Languages" />
          <div className="simple-list">
            {(cv.languages || []).map((language) => (
              <div className="simple-list__row" key={language.name}>
                <strong>{language.name}</strong>
                <Badge tone="outline">{language.level}</Badge>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <SectionHead kicker="references" title="References" />
          <div className="simple-list">
            {(cv.references || []).map((reference) => (
              <div className="simple-list__row" key={reference.name}>
                <strong>{reference.name}</strong>
                <a href={`mailto:${reference.email}`} className="inline-link">{reference.email}</a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
