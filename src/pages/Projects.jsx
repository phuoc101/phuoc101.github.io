import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, ButtonLink, SectionHead, Tags } from '../components/UI';
import { pages, projects } from '../lib/content';

const categoryIcon = {
  Robotics: 'route',
  'Machine Learning': 'activity',
  Competition: 'trophy',
};

export default function Projects() {
  return (
    <div className="container page">
      <header className="page-header">
        <div className="section-kicker">things I&apos;ve built</div>
        <div className="page-headline">
          <h1>Projects</h1>
          <Mascot page="projects" />
        </div>
        <Markdown>{pages.projects?.body}</Markdown>
      </header>

      <SectionHead kicker="index" title={`${String(projects.length).padStart(2, '0')} selected projects`} />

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
            <h2>{project.title}</h2>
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
    </div>
  );
}
