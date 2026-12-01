import { Link } from 'react-router-dom';
import Icon from './Icon';
import { parseRating } from '../lib/helpers';

export function Badge({ children, tone = 'default', className = '' }) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>;
}

export function SectionHead({ kicker, title, description, action }) {
  return (
    <div className="section-head">
      <div>
        {kicker && <div className="section-kicker">{kicker}</div>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {action && <div className="section-action">{action}</div>}
    </div>
  );
}

export function ProgressBar({ value, label = 'progress' }) {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div className="progress__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function ButtonLink({ to, href, children, icon, variant = 'ghost', className = '' }) {
  const content = (
    <>
      {icon && <Icon name={icon} size={16} />}
      <span>{children}</span>
    </>
  );
  const classes = `btn btn--${variant} ${className}`.trim();

  if (to) return <Link to={to} className={classes}>{content}</Link>;
  return (
    <a
      href={href}
      className={classes}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  );
}

export function StarRating({ rating, size = 'md', className = '' }) {
  const parsed = parseRating(rating);
  if (!parsed) return null;
  const { value, max } = parsed;
  const filled = Math.max(0, Math.min(Math.round(value), max));
  return (
    <span
      className={`star-rating star-rating--${size} ${className}`.trim()}
      aria-label={`Rated ${value} out of ${max}`}
    >
      <span className="star-rating__stars" aria-hidden="true">
        {'★'.repeat(filled)}
        {'☆'.repeat(Math.max(0, max - filled))}
      </span>
      <span className="star-rating__value" aria-hidden="true">
        {value}/{max}
      </span>
    </span>
  );
}

export function Tags({ items = [], limit }) {
  if (!items.length) return null;
  const shown = limit ? items.slice(0, limit) : items;
  return (
    <div className="tags">
      {shown.map((tag) => (
        <span className="tag" key={tag}>{tag}</span>
      ))}
    </div>
  );
}

export function MetaItem({ icon, children }) {
  return (
    <span className="meta-item">
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

export function EmptyState({ title, description }) {
  return (
    <div className="empty-state">
      <Icon name="search" size={26} />
      <h3>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  );
}
