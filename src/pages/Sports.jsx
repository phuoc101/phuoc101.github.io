import Icon from '../components/Icon';
import Mascot from '../components/Mascot';
import Markdown from '../components/Markdown';
import { Badge, ButtonLink, MetaItem, SectionHead } from '../components/UI';
import { pages, runsDoc } from '../lib/content';
import { daysUntil, formatDate, parseDistance } from '../lib/helpers';

const isPlaceholder = (value) => !value || /your_|example|placeholder/i.test(value);

function Countdown({ date }) {
  const days = daysUntil(date);
  if (days === null) return null;
  if (days < 0) return <Badge tone="muted">Date passed</Badge>;
  if (days === 0) return <Badge tone="gold">Race day</Badge>;
  return <Badge tone="accent">T−{days} days</Badge>;
}

export default function Sports() {
  const stravaUrl = runsDoc.strava_url;
  const stravaReady = !isPlaceholder(stravaUrl);

  const playlistUrl = runsDoc.badminton_playlist_url || '';
  const playlistId = playlistUrl.match(/[?&]list=([^&]+)/)?.[1];
  const playlistReady = Boolean(playlistId) && !isPlaceholder(playlistId);

  const finished = runsDoc.finished_runs || [];
  const upcoming = runsDoc.upcoming_runs || [];
  const bucket = runsDoc.bucket_list_runs || [];
  const totalKm = finished.reduce((sum, run) => sum + parseDistance(run.distance), 0).toFixed(1);

  return (
    <div className="container page theme-page">
      <header className="page-header page-header--other">
        <div className="section-kicker">other · sports</div>
        <div className="page-headline">
          <h1>Sports &amp; Training</h1>
          <Mascot page="sports" />
        </div>
        <Markdown>{pages.sports?.body}</Markdown>
      </header>

      <section className="athlete-bar">
        <div className="athlete-bar__strava">
          <div className="athlete-bar__icon"><Icon name="strava" size={26} /></div>
          <div>
            <Badge tone={stravaReady ? 'accent' : 'muted'}>
              {stravaReady ? 'STRAVA CONNECTED' : 'STRAVA LINK PENDING'}
            </Badge>
            <h2>Track the miles</h2>
            <p>
              {stravaReady
                ? 'Follow my runs, rides and training log on Strava.'
                : 'Add your Strava profile URL in content/sports/runs.md to activate this card.'}
            </p>
          </div>
          {stravaReady && (
            <ButtonLink href={stravaUrl} icon="arrowUpRight" variant="primary">Open profile</ButtonLink>
          )}
        </div>
        <div className="athlete-bar__stats">
          <div><strong>{String(finished.length).padStart(2, '0')}</strong><span>Finished races</span></div>
          <div><strong>{totalKm}</strong><span>Kilometres raced</span></div>
          <div><strong>{String(upcoming.length).padStart(2, '0')}</strong><span>Upcoming</span></div>
          <div><strong>{String(bucket.length).padStart(2, '0')}</strong><span>Bucket list</span></div>
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="on the court" title="Badminton" />
        <div className="badminton-panel">
          <div className="video-frame">
            {playlistReady ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed?listType=playlist&list=${playlistId}`}
                title={runsDoc.badminton_title || 'Badminton playlist'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <div className="video-placeholder">
                <Icon name="shuttlecock" size={42} />
                <strong>{runsDoc.badminton_title || 'Badminton playlist'}</strong>
                <p>Add a YouTube playlist URL in <code>content/sports/runs.md</code> to embed it here.</p>
              </div>
            )}
          </div>
          <div className="badminton-panel__copy">
            <Badge tone="coral">COURT TIME</Badge>
            <h3>{runsDoc.badminton_title || 'Badminton Sessions & Highlights'}</h3>
            <p>
              When the running shoes come off, the racket comes out. A mix of club sessions,
              smashes, and the occasional miraculous save.
            </p>
            {playlistReady && (
              <ButtonLink href={playlistUrl} icon="play">View full playlist</ButtonLink>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="on the calendar" title="Upcoming runs" />
        <div className="run-grid">
          {upcoming.map((run) => (
            <article className="run-card run-card--upcoming" key={run.name}>
              <div className="run-card__head">
                <Countdown date={run.date} />
                <Badge tone="outline">{run.status || 'Scheduled'}</Badge>
              </div>
              <h3>{run.name}</h3>
              <div className="run-card__meta">
                <MetaItem icon="calendar">{formatDate(run.date)}</MetaItem>
                <MetaItem icon="route">{run.distance}</MetaItem>
                {run.location && <MetaItem icon="pin">{run.location}</MetaItem>}
              </div>
              {run.goal_time && (
                <div className="run-card__goal">
                  <Icon name="target" size={15} /> Goal: <strong>{run.goal_time}</strong>
                </div>
              )}
              {run.notes && <p>{run.notes}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="in the books" title="Finished runs" />
        <div className="run-table" role="list">
          <div className="run-table__header" aria-hidden="true">
            <span>Event</span><span>Date</span><span>Distance</span><span>Time</span><span>Pace</span>
          </div>
          {finished.map((run) => (
            <article className="run-row" role="listitem" key={`${run.name}-${run.date}`}>
              <div className="run-row__name">
                <Icon name="trophy" size={16} />
                <div>
                  <strong>{run.name}</strong>
                  {run.location && <small>{run.location}</small>}
                </div>
              </div>
              <span className="mono">{formatDate(run.date, { year: 'numeric', month: 'short' })}</span>
              <span className="mono">{run.distance}</span>
              <span className="mono run-row__time">{run.time}</span>
              <span className="mono">{run.pace || '—'}</span>
              {run.notes && <p className="run-row__notes">{run.notes}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="someday" title="Bucket list runs" />
        <div className="run-grid">
          {bucket.map((run) => (
            <article className="run-card run-card--bucket" key={run.name}>
              <div className="run-card__head">
                <Badge tone="gold">{run.horizon || 'Someday'}</Badge>
                <Icon name="spark" size={18} />
              </div>
              <h3>{run.name}</h3>
              <div className="run-card__meta">
                <MetaItem icon="route">{run.distance}</MetaItem>
                {run.location && <MetaItem icon="pin">{run.location}</MetaItem>}
              </div>
              {run.notes && <p>{run.notes}</p>}
            </article>
          ))}
        </div>
      </section>

      {runsDoc.body && (
        <section className="section">
          <SectionHead kicker="logbook" title="Training notes" />
          <div className="prose-panel prose-panel--other">
            <Markdown>{runsDoc.body}</Markdown>
          </div>
        </section>
      )}
    </div>
  );
}
