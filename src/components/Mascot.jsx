// Flat anime-style border collie beside each headline. Colours come from CSS
// variables so the mascot follows the page palette and the light/dark theme.

function Eye({ x, y = 84 }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx="11" ry="13" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="2.5" />
      <ellipse cx={x + 1} cy={y + 2} rx="7" ry="9" fill="var(--mascot-accent)" />
      <ellipse cx={x + 1} cy={y + 5} rx="4" ry="5" fill="var(--mascot-ink)" />
      <circle cx={x - 3} cy={y - 4} r="3.5" fill="#fff" />
      <circle cx={x + 4} cy={y + 6} r="2" fill="#fff" opacity="0.85" />
    </g>
  );
}

function Face({ x = 100, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(-100 0)`}>
      <path d="M52 56c-15-8-27 5-25 24 2 17 13 29 25 27 9-2 11-18 7-31-3-9-5-17-7-20Z" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M148 56c15-8 27 5 25 24-2 17-13 29-25 27-9-2-11-18-7-31 3-9 5-17 7-20Z" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M52 66c-8-3-14 4-13 15 1 9 7 16 14 15 4-1 5-11 3-19-2-5-3-9-4-11Z" fill="var(--mascot-blush)" opacity="0.65" />
      <path d="M148 66c8-3 14 4 13 15-1 9-7 16-14 15-4-1-5-11-3-19 2-5 3-9 4-11Z" fill="var(--mascot-blush)" opacity="0.65" />
      <path d="M100 26c33 0 56 21 58 53 2 28-14 51-36 58-7 3-37 3-44 0-22-7-38-30-36-58 2-32 25-53 58-53Z" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="4" />
      <path d="M100 28c-9 15-13 33-11 51 1 15 7 28 11 34 4-6 10-19 11-34 2-18-2-36-11-51Z" fill="var(--mascot-cream)" />
      <ellipse cx="100" cy="108" rx="23" ry="16" fill="var(--mascot-cream)" />
      <Eye x={78} />
      <Eye x={122} />
      <path d="M68 67q10-6 20-1M112 66q10-5 20 1" fill="none" stroke="var(--mascot-ink)" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="62" cy="104" rx="10" ry="6" fill="var(--mascot-blush)" opacity="0.65" />
      <ellipse cx="138" cy="104" rx="10" ry="6" fill="var(--mascot-blush)" opacity="0.65" />
      <path d="M94 101q6-5 12 0-2 8-6 8t-6-8Z" fill="var(--mascot-ink)" />
      <path d="M100 109v5m0 0q-7 8-14 2m14-2q7 8 14 2" fill="none" stroke="var(--mascot-ink)" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Body() {
  return (
    <g>
      <path d="M142 176c18-4 26-18 22-34-2-8-8-12-14-10 9 10 8 20-2 26" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M100 142c-27 0-43 17-45 43h90c-2-26-18-43-45-43Z" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M100 144c-10 12-14 26-13 41h26c1-15-3-29-13-41Z" fill="var(--mascot-cream)" />
      <ellipse cx="70" cy="185" rx="16" ry="10" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
      <ellipse cx="130" cy="185" rx="16" ry="10" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
    </g>
  );
}

function Sparkles() {
  return (
    <g fill="var(--mascot-accent)">
      <path d="M20 64c2 0 4 12 14 16-10 4-12 16-14 16-2 0-4-12-14-16 10-4 12-16 14-16Z" />
      <circle cx="184" cy="78" r="5" />
      <circle cx="24" cy="154" r="4" opacity="0.7" />
    </g>
  );
}

const ART = {
  main: (
    <>
      <path d="M138 160c14-6 22-20 20-36" fill="none" stroke="var(--mascot-fur)" strokeWidth="15" strokeLinecap="round" />
      <circle cx="158" cy="120" r="12" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
      <Body />
      <Face />
      <g>
        <path d="M6 10h54a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H40l-12 10 3-10H6a10 10 0 0 1-10-10V20A10 10 0 0 1 6 10Z" fill="var(--mascot-cream)" stroke="var(--mascot-accent)" strokeWidth="3.5" strokeLinejoin="round" />
        <text x="31" y="43" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="24" fontWeight="900" fill="var(--mascot-accent)">hi!</text>
      </g>
      <Sparkles />
    </>
  ),
  publications: (
    <>
      <g>
        <rect x="8" y="132" width="44" height="36" rx="11" fill="var(--mascot-accent)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
        <path d="M30 132v-10" stroke="var(--mascot-ink)" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="30" cy="118" r="5" fill="var(--mascot-secondary)" stroke="var(--mascot-ink)" strokeWidth="2.5" />
        <circle cx="21" cy="150" r="4" fill="var(--mascot-cream)" />
        <circle cx="39" cy="150" r="4" fill="var(--mascot-cream)" />
        <rect x="18" y="168" width="26" height="14" rx="5" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="3" />
      </g>
      <Body />
      <Face />
      <g transform="rotate(12 166 54)">
        <rect x="146" y="20" width="40" height="56" rx="6" fill="var(--mascot-cream)" stroke="var(--mascot-accent)" strokeWidth="3.5" />
        <path d="M154 36h24M154 48h24M154 60h14" stroke="var(--mascot-accent)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </>
  ),
  projects: (
    <>
      <Body />
      <path d="M52 56c0-24 20-40 48-40s48 16 48 40v7H52Z" fill="#ffc247" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M46 60h108" stroke="var(--mascot-ink)" strokeWidth="6" strokeLinecap="round" />
      <Face />
      <g transform="rotate(-35 164 146)">
        <path d="M150 126h22v34h-22z" fill="var(--mascot-fur)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
        <path d="M150 128c-8 2-12 9-12 16 0 8 5 14 13 14" fill="none" stroke="var(--mascot-accent)" strokeWidth="6" strokeLinecap="round" />
      </g>
      <Sparkles />
    </>
  ),
  cv: (
    <>
      <Body />
      <path d="M100 142 80 158l20 20 20-20Z" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="3" strokeLinejoin="round" />
      <path d="m100 158-9 12 9 14 9-14Z" fill="var(--mascot-secondary)" />
      <Face />
      <g>
        <rect x="6" y="146" width="62" height="40" rx="6" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
        <path d="M22 158h30M22 168h20" stroke="var(--mascot-accent)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M2 188h70" stroke="var(--mascot-ink)" strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  ),
  reading: (
    <>
      <Body />
      <Face />
      <g fill="none" stroke="var(--mascot-accent)" strokeWidth="3.5">
        <circle cx="78" cy="84" r="17" />
        <circle cx="122" cy="84" r="17" />
        <path d="M95 84h10M61 80l-10-4M139 80l10-4" strokeLinecap="round" />
      </g>
      <g>
        <path d="M100 146c14-9 28-9 42 0v42c-14-9-28-9-42 0-14-9-28-9-42 0v-42c14-9 28-9 42 0Z" fill="var(--mascot-accent)" stroke="var(--mascot-ink)" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M100 146v42M70 158h22M70 170h18M110 158h22M112 170h18" stroke="var(--mascot-cream)" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
      </g>
    </>
  ),
  sports: (
    <>
      <g stroke="var(--mascot-accent)" strokeWidth="4" strokeLinecap="round" opacity="0.8">
        <path d="M6 58h24M2 76h20M8 94h24" />
      </g>
      <g transform="rotate(-10 100 120)">
        <Body />
        <path d="M70 186c-12 8-24 12-38 8" fill="none" stroke="var(--mascot-fur)" strokeWidth="14" strokeLinecap="round" />
        <ellipse cx="26" cy="194" rx="13" ry="8" fill="var(--mascot-accent)" stroke="var(--mascot-ink)" strokeWidth="3" />
        <Face />
      </g>
      <Sparkles />
    </>
  ),
  anime: (
    <>
      <Body />
      <Face />
      <g>
        <rect x="4" y="126" width="60" height="42" rx="9" fill="var(--mascot-accent)" stroke="var(--mascot-ink)" strokeWidth="3.5" />
        <rect x="11" y="133" width="46" height="28" rx="4" fill="var(--mascot-cream)" />
        <path d="m24 140 18 7-18 7Z" fill="var(--mascot-secondary)" />
        <path d="M20 174h28" stroke="var(--mascot-ink)" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="rotate(8 168 158)">
        <path d="m148 148 8 40h28l8-40Z" fill="var(--mascot-cream)" stroke="var(--mascot-ink)" strokeWidth="3.5" strokeLinejoin="round" />
        <g fill="var(--mascot-accent)">
          <circle cx="156" cy="142" r="8" />
          <circle cx="172" cy="136" r="9" />
          <circle cx="188" cy="142" r="7" />
        </g>
      </g>
      <Sparkles />
    </>
  ),
};

export default function Mascot({ page }) {
  return (
    <span className="mascot" aria-hidden="true">
      <svg viewBox="0 0 200 200" role="presentation">
        {ART[page] || ART.main}
      </svg>
    </span>
  );
}
