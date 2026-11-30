// Flat, multi-colour object drawings for the wallpaper. Each icon uses the
// slot's three interpolated colours via --c1/--c2/--c3.

const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };

const ICONS = {
  book: (
    <>
      <path d="M50 27C40 19 26 17 10 19v56c16-2 30 0 40 8 10-8 24-10 40-8V19c-16-2-30 0-40 8Z" fill="var(--c1)" />
      <path d="M50 27v56M20 35h20M20 46h20M60 35h20M60 46h20" {...line} stroke="var(--c3)" strokeWidth="3" opacity="0.5" />
      <path d="M70 17v31l-8-6-8 6V17" fill="var(--c2)" />
    </>
  ),
  paper: (
    <>
      <path d="M8 20 92 40 54 56 68 90 8 20Z" fill="var(--c1)" />
      <path d="M8 20 54 56 92 40M54 56l14 34" {...line} stroke="var(--c3)" strokeWidth="3" opacity="0.55" />
      <path d="M8 20 54 56 92 40Z" fill="var(--c2)" opacity="0.55" />
    </>
  ),
  laptop: (
    <>
      <rect x="16" y="16" width="68" height="50" rx="7" fill="var(--c1)" />
      <rect x="22" y="22" width="56" height="38" rx="4" fill="var(--c2)" />
      <path d="M8 70h84l-8 14H16Z" fill="var(--c3)" />
      <rect x="44" y="74" width="12" height="3" rx="1.5" fill="var(--c1)" />
    </>
  ),
  cup: (
    <>
      <path d="M18 38h54l-5 46H23Z" fill="var(--c1)" />
      <path d="M72 48h8a13 13 0 0 1 0 26h-8" {...line} stroke="var(--c2)" strokeWidth="7" />
      <path d="M34 28c-7-9 7-11 0-20M54 28c-7-9 7-11 0-20" {...line} stroke="var(--c3)" strokeWidth="4" />
      <path d="M24 48h42" stroke="var(--c3)" strokeWidth="3" opacity="0.5" />
    </>
  ),
  cap: (
    <>
      <path d="M50 18 92 38 50 58 8 38Z" fill="var(--c1)" />
      <path d="M30 50v16c0 10 40 10 40 0V50" fill="var(--c2)" />
      <path d="M50 58v28" {...line} stroke="var(--c3)" strokeWidth="4" />
      <circle cx="50" cy="88" r="6" fill="var(--c3)" />
    </>
  ),
  gear: (
    <>
      <path d="M50 6l8 11 13-4 4 13 12 4-4 13 11 8-11 8 4 13-12 4-4 13-13-4-8 11-8-11-13 4-4-13-12-4 4-13-11-8 11-8-4-13 12-4 4-13 13 4Z" fill="var(--c1)" />
      <circle cx="50" cy="50" r="14" fill="var(--c2)" />
      <circle cx="50" cy="50" r="6" fill="var(--c3)" />
    </>
  ),
  dumbbell: (
    <>
      <rect x="18" y="44" width="64" height="12" rx="6" fill="var(--c2)" />
      <rect x="6" y="30" width="16" height="40" rx="5" fill="var(--c1)" />
      <rect x="78" y="30" width="16" height="40" rx="5" fill="var(--c1)" />
      <rect x="23" y="36" width="10" height="28" rx="4" fill="var(--c3)" />
      <rect x="67" y="36" width="10" height="28" rx="4" fill="var(--c3)" />
    </>
  ),
  tv: (
    <>
      <rect x="10" y="24" width="80" height="52" rx="10" fill="var(--c1)" />
      <rect x="17" y="31" width="66" height="38" rx="5" fill="var(--c2)" />
      <path d="m34 12 16 12M66 12 50 24" {...line} stroke="var(--c3)" strokeWidth="4" />
      <rect x="39" y="78" width="22" height="7" rx="3" fill="var(--c3)" />
    </>
  ),
  popcorn: (
    <>
      <path d="M22 40h56l-6 48H28Z" fill="var(--c1)" />
      <path d="M32 46l4 36M50 46v36M68 46l-4 36" stroke="var(--c2)" strokeWidth="5" opacity="0.7" />
      <g fill="var(--c3)">
        <circle cx="32" cy="30" r="9" />
        <circle cx="50" cy="24" r="10" />
        <circle cx="68" cy="30" r="9" />
      </g>
    </>
  ),
  sparkle: (
    <>
      <path d="M50 6c4 0 7 27 37 44-30 17-33 44-37 44-4 0-7-27-37-44C43 33 46 6 50 6Z" fill="var(--c1)" />
      <path d="M50 6c4 0 7 27 37 44-30 17-33 44-37 44" fill="var(--c2)" opacity="0.45" />
      <circle cx="84" cy="18" r="5" fill="var(--c3)" />
      <circle cx="16" cy="82" r="4" fill="var(--c3)" />
    </>
  ),
  star: (
    <>
      <path d="m50 8 13 26 29 4-21 20 5 29-26-14-26 14 5-29L8 38l29-4Z" fill="var(--c1)" />
      <path d="m50 30 6 12 13 2-10 9 3 14-12-7-12 7 3-14-10-9 13-2Z" fill="var(--c2)" />
    </>
  ),
  leaf: (
    <>
      <path d="M16 82C8 44 38 14 84 16c4 44-26 72-68 66Z" fill="var(--c1)" />
      <path d="M16 82C32 56 52 38 82 18" {...line} stroke="var(--c3)" strokeWidth="4" />
      <path d="M40 56c-2-12 2-22 12-30M58 42c8 0 16 4 20 12" {...line} stroke="var(--c2)" strokeWidth="3" />
    </>
  ),
  bolt: (
    <>
      <path d="M56 6 26 54h20l-6 40 34-50H52Z" fill="var(--c1)" />
      <path d="M56 6 26 54h20l4-48Z" fill="var(--c2)" opacity="0.7" />
    </>
  ),
  shoe: (
    <>
      <path d="M8 66c14-2 24-8 32-24l14 8 18 16 20 4v12H8Z" fill="var(--c1)" />
      <path d="M8 78h84" stroke="var(--c2)" strokeWidth="7" strokeLinecap="round" />
      <path d="m38 54 12 7M44 48l12 7" {...line} stroke="var(--c3)" strokeWidth="3" />
    </>
  ),
  chevron: (
    <>
      <path d="m22 20 30 30-30 30" {...line} stroke="var(--c1)" strokeWidth="12" />
      <path d="m56 20 30 30-30 30" {...line} stroke="var(--c2)" strokeWidth="12" />
    </>
  ),
  triangle: (
    <>
      <path d="M50 12 90 82H10Z" fill="var(--c1)" />
      <path d="m42 36 26 16-26 16Z" fill="var(--c2)" />
    </>
  ),
  circle: (
    <>
      <circle cx="50" cy="50" r="40" fill="var(--c1)" />
      <path d="M16 36c22 6 46 6 68 0M16 64c22-6 46-6 68 0M50 10v80" {...line} stroke="var(--c3)" strokeWidth="3" opacity="0.5" />
      <circle cx="50" cy="50" r="9" fill="var(--c2)" />
    </>
  ),
  disc: (
    <>
      <circle cx="50" cy="50" r="40" fill="var(--c1)" />
      <circle cx="50" cy="50" r="24" fill="var(--c2)" />
      <circle cx="50" cy="50" r="8" fill="var(--c3)" />
      <path d="M50 18a32 32 0 0 1 32 32" {...line} stroke="var(--c3)" strokeWidth="3" opacity="0.6" />
    </>
  ),
  tile: (
    <>
      <rect x="14" y="14" width="72" height="72" rx="18" fill="var(--c1)" />
      <rect x="28" y="28" width="44" height="44" rx="12" fill="var(--c2)" />
      <circle cx="50" cy="50" r="9" fill="var(--c3)" />
    </>
  ),
  capsule: (
    <g transform="rotate(-35 50 50)">
      <rect x="36" y="10" width="28" height="68" rx="5" fill="var(--c1)" />
      <path d="M36 72h28l-14 18Z" fill="var(--c2)" />
      <rect x="36" y="10" width="28" height="11" fill="var(--c3)" />
    </g>
  ),
  flower: (
    <>
      <g fill="var(--c1)">
        <circle cx="50" cy="24" r="16" />
        <circle cx="50" cy="76" r="16" />
        <circle cx="24" cy="50" r="16" />
        <circle cx="76" cy="50" r="16" />
      </g>
      <circle cx="50" cy="50" r="15" fill="var(--c2)" />
      <circle cx="50" cy="50" r="6" fill="var(--c3)" />
    </>
  ),
  racket: (
    <g transform="rotate(-28 50 50)">
      <ellipse cx="50" cy="36" rx="27" ry="32" fill="var(--c1)" />
      <ellipse cx="50" cy="36" rx="21" ry="26" fill="var(--c2)" />
      <g {...line} stroke="var(--c3)" strokeWidth="2" opacity="0.75">
        <path d="M36 20h28M31 30h38M29 40h42M31 50h38M36 60h28" />
        <path d="M38 18v36M50 12v48M62 18v36" />
      </g>
      <path d="M43 68h14l-2 26h-10Z" fill="var(--c3)" />
    </g>
  ),
  shuttle: (
    <>
      <path d="M22 16h56L60 58H40Z" fill="var(--c1)" />
      <path d="M40 58h20l-4 24h-12Z" fill="var(--c2)" />
      <g {...line} stroke="var(--c3)" strokeWidth="3" opacity="0.7">
        <path d="M33 32h34M37 46h26" />
      </g>
      <path d="M45 82h10" stroke="var(--c3)" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  runner: (
    <>
      <circle cx="64" cy="16" r="9" fill="var(--c1)" />
      <g {...line} strokeWidth="9">
        <path d="M58 30 44 52" stroke="var(--c2)" />
        <path d="m44 52-18 14M44 52l20 24" stroke="var(--c1)" />
      </g>
      <g {...line} stroke="var(--c3)" strokeWidth="7">
        <path d="M53 36 32 28M52 42l18 8" />
      </g>
      <circle cx="26" cy="66" r="5" fill="var(--c3)" />
      <circle cx="66" cy="78" r="5" fill="var(--c3)" />
    </>
  ),
  mountain: (
    <>
      <path d="M6 82 40 28l18 24 12-16 24 46Z" fill="var(--c1)" />
      <path d="m40 28 10 14-10 6-9-6Z" fill="var(--c3)" />
      <path d="M6 82h88" stroke="var(--c2)" strokeWidth="7" strokeLinecap="round" />
      <g {...line} stroke="var(--c2)" strokeWidth="4">
        <path d="M72 22v22" />
        <path d="M72 23h18l-5 7 5 7H72" fill="var(--c2)" stroke="none" />
      </g>
    </>
  ),
  swimmer: (
    <>
      <circle cx="26" cy="42" r="9" fill="var(--c1)" />
      <path d="M34 43h34" stroke="var(--c2)" strokeWidth="12" strokeLinecap="round" />
      <g {...line} stroke="var(--c3)" strokeWidth="7">
        <path d="M52 37 68 22M68 46l16 8" />
      </g>
      <path d="M10 72c10-8 18 8 28 0s18 8 28 0 18 8 26 0" {...line} stroke="var(--c1)" strokeWidth="5" />
      <path d="M14 86c10-8 18 8 28 0s18 8 28 0" {...line} stroke="var(--c3)" strokeWidth="4" />
    </>
  ),
  waves: (
    <>
      <path d="M8 34c12-12 24 12 36 0s24 12 48-4" {...line} stroke="var(--c1)" strokeWidth="9" />
      <path d="M8 54c12-12 24 12 36 0s24 12 48-4" {...line} stroke="var(--c2)" strokeWidth="9" />
      <path d="M8 74c12-12 24 12 36 0s24 12 48-4" {...line} stroke="var(--c3)" strokeWidth="9" />
    </>
  ),
  barbell: (
    <>
      <rect x="8" y="46" width="84" height="8" rx="4" fill="var(--c2)" />
      <rect x="10" y="28" width="13" height="44" rx="5" fill="var(--c1)" />
      <rect x="25" y="35" width="8" height="30" rx="3" fill="var(--c3)" />
      <rect x="77" y="28" width="13" height="44" rx="5" fill="var(--c1)" />
      <rect x="67" y="35" width="8" height="30" rx="3" fill="var(--c3)" />
    </>
  ),
};

export function WallpaperIcon({ name }) {
  return ICONS[name] || ICONS.tile;
}

export const ICON_NAMES = Object.keys(ICONS);
