// Penguin mascot artwork. One pose per page, generated as flat anime-style
// illustrations and cut out to transparent PNGs so they sit on any theme.
// Add or swap a pose by dropping a PNG in public/assets/img/mascots/ and
// pointing the matching entry below at it.

// Bump this whenever the artwork files are replaced in place. The PNGs use
// stable filenames, and nginx caches images for 30 days, so the query string
// forces browsers to fetch the new art instead of a stale cached copy.
const ART_VERSION = '2026-12-01d';

const POSES = {
  home: 'penguin-home',
  publications: 'penguin-publications',
  projects: 'penguin-projects',
  cv: 'penguin-cv',
  reading: 'penguin-reading',
  sports: 'penguin-sports',
  anime: 'penguin-anime',
};

// Home passes "main"; keep it as an alias for the waving pose.
const ALIASES = { main: 'home' };

/**
 * Renders a mascot pose. Pass `onClick` to make the penguin itself a button
 * (the home page uses it to pop a random fun fact); without it the mascot is
 * purely decorative and ignored by screen readers and the pointer.
 */
export default function Mascot({ page, onClick, label }) {
  const key = ALIASES[page] || page;
  const pose = POSES[key] || POSES.home;
  const img = <img src={`/assets/img/mascots/${pose}.png?v=${ART_VERSION}`} alt="" />;

  if (!onClick) {
    return (
      <span className="mascot" aria-hidden="true">
        {img}
      </span>
    );
  }

  return (
    <button
      type="button"
      className="mascot mascot--button"
      onClick={onClick}
      aria-label={label || 'Show a random fun fact'}
    >
      {img}
    </button>
  );
}
