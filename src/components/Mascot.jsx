// Flat anime-style border collie inspired by the reference illustration:
// shaggy black-and-white coat, amber eyes, blush and a happy tongue.
// Each page gets its own pose. Colours follow the site palette via CSS vars.

const OUTLINE = {
  stroke: 'var(--mascot-ink)',
  strokeWidth: 2,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
};

function Ear({ side = 'left', sweep = 0 }) {
  const flip = side === 'right' ? 'translate(200 0) scale(-1 1)' : undefined;
  return (
    <g transform={`${flip || ''} rotate(${sweep} 58 58)`}>
      <path
        d="M66 48c-13-17-35-19-43-5-7 12 0 29 18 35 9 3 18 1 25-6Z"
        fill="var(--mascot-fur)"
        {...OUTLINE}
      />
      <path d="M50 52c-9-8-20-8-23-1-3 6 4 14 13 17" fill="var(--mascot-blush)" opacity="0.32" />
    </g>
  );
}

function Head({ tilt = 0, sweep = 0, tongue = true, glasses = false }) {
  return (
    <g transform={`rotate(${tilt} 100 78)`}>
      <Ear side="left" sweep={sweep} />
      <Ear side="right" sweep={-sweep} />
      <path
        d="M100 28c20-1 37 10 43 27l9-5-5 14 8 5-8 7 3 12-11-1c-5 15-20 25-39 25s-34-10-39-25l-11 1 3-12-8-7 8-5-5-14 9 5c6-17 23-28 43-27Z"
        fill="var(--mascot-fur)"
        {...OUTLINE}
      />
      <path
        d="M100 30c-8 12-12 26-11 39 1 12 6 22 11 28 5-6 10-16 11-28 1-13-3-27-11-39Z"
        fill="var(--mascot-cream)"
      />
      <path
        d="M69 89c7 8 18 12 31 12s24-4 31-12c1 12-10 22-31 22s-32-10-31-22Z"
        fill="var(--mascot-cream)"
      />
      <path d="M68 61c8-5 17-5 23-1M109 60c6-4 15-4 23 1" fill="none" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <ellipse cx="79" cy="73" rx="9" ry="11" fill="var(--mascot-eye)" />
      <ellipse cx="121" cy="73" rx="9" ry="11" fill="var(--mascot-eye)" />
      <circle cx="81" cy="75" r="4.5" fill="var(--mascot-ink)" />
      <circle cx="123" cy="75" r="4.5" fill="var(--mascot-ink)" />
      <circle cx="76" cy="69" r="3" fill="#fff" />
      <circle cx="118" cy="69" r="3" fill="#fff" />
      <circle cx="84" cy="79" r="1.5" fill="#fff" opacity="0.8" />
      <circle cx="126" cy="79" r="1.5" fill="#fff" opacity="0.8" />
      <ellipse cx="65" cy="96" rx="8" ry="5" fill="var(--mascot-blush)" opacity="0.5" />
      <ellipse cx="135" cy="96" rx="8" ry="5" fill="var(--mascot-blush)" opacity="0.5" />
      <path d="M93 92c4-4 10-4 14 0 0 6-3 10-7 10s-7-4-7-10Z" fill="var(--mascot-ink)" />
      <path d="M100 102v5m0 0c-5 7-12 6-15 1m15-1c5 7 12 6 15 1" fill="none" stroke="var(--mascot-ink)" strokeWidth="2.5" strokeLinecap="round" />
      {tongue && (
        <path d="M94 107h12v9c0 5-3 8-6 8s-6-3-6-8Z" fill="var(--mascot-tongue)" {...OUTLINE} />
      )}
      {glasses && (
        <g fill="none" stroke="var(--mascot-ink)" strokeWidth="2.5">
          <circle cx="79" cy="73" r="15" />
          <circle cx="121" cy="73" r="15" />
          <path d="M94 73h12M64 70l-8-4M136 70l8-4" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

function SittingBody() {
  return (
    <g>
      <path
        d="M142 174c18-3 30-15 30-30 0-8-5-13-10-10 6 12-4 22-18 27"
        fill="var(--mascot-fur)"
        {...OUTLINE}
      />
      <path
        d="M100 120c-24 0-40 16-42 40-1 13-1 24 2 29h80c3-5 3-16 2-29-2-24-18-40-42-40Z"
        fill="var(--mascot-fur)"
        {...OUTLINE}
      />
      <path
        d="M100 122c-8 13-12 28-11 44 0 8 1 16 3 23h16c2-7 3-15 3-23 1-16-3-31-11-44Z"
        fill="var(--mascot-cream)"
      />
      <path d="M76 152c-2 12-2 24 0 37h15c-2-13-2-25 0-37" fill="var(--mascot-cream)" {...OUTLINE} />
      <path d="M109 152c2 12 2 24 0 37h15c2-13 2-25 0-37" fill="var(--mascot-cream)" {...OUTLINE} />
      <ellipse cx="83" cy="188" rx="15" ry="7" fill="var(--mascot-cream)" {...OUTLINE} />
      <ellipse cx="117" cy="188" rx="15" ry="7" fill="var(--mascot-cream)" {...OUTLINE} />
      <path d="M76 188v5M83 187v6M90 188v5M110 188v5M117 187v6M124 188v5" stroke="var(--mascot-ink)" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function WavePaw() {
  return (
    <g>
      <path d="M70 150C56 138 43 119 32 99" fill="none" stroke="var(--mascot-fur)" strokeWidth="15" strokeLinecap="round" />
      <path d="M31 101c-11-8-14-22-8-30 7-9 21-6 26 3 5 10 2 23-6 28" fill="var(--mascot-cream)" {...OUTLINE} />
      <ellipse cx="30" cy="86" rx="8" ry="10" fill="var(--mascot-pad)" />
      <circle cx="18" cy="77" r="4" fill="var(--mascot-pad)" />
      <circle cx="28" cy="72" r="4" fill="var(--mascot-pad)" />
      <circle cx="39" cy="75" r="4" fill="var(--mascot-pad)" />
      <circle cx="44" cy="84" r="3.5" fill="var(--mascot-pad)" />
    </g>
  );
}

function Sparkles() {
  return (
    <g fill="var(--mascot-accent)">
      <path d="M18 52c2 0 3 10 11 13-8 3-9 13-11 13-2 0-3-10-11-13 8-3 9-13 11-13Z" />
      <circle cx="186" cy="70" r="4" />
      <circle cx="22" cy="164" r="3" opacity="0.7" />
    </g>
  );
}

const SCENES = {
  home: (
    <>
      <SittingBody />
      <WavePaw />
      <Head />
      <g>
        <path d="M8 10h52a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H38l-11 9 3-9H8a10 10 0 0 1-10-10V20A10 10 0 0 1 8 10Z" fill="var(--mascot-cream)" stroke="var(--mascot-accent)" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="32" y="41" textAnchor="middle" fontFamily="Nunito, sans-serif" fontSize="23" fontWeight="900" fill="var(--mascot-accent)">hi!</text>
      </g>
      <Sparkles />
    </>
  ),
  publications: (
    <>
      <SittingBody />
      <g>
        <rect x="4" y="132" width="40" height="32" rx="9" fill="var(--mascot-accent)" {...OUTLINE} />
        <path d="M24 132v-9" stroke="var(--mascot-ink)" strokeWidth="2.5" />
        <circle cx="24" cy="119" r="4" fill="var(--mascot-secondary)" {...OUTLINE} />
        <circle cx="16" cy="148" r="3.5" fill="var(--mascot-cream)" />
        <circle cx="32" cy="148" r="3.5" fill="var(--mascot-cream)" />
      </g>
      <Head tilt={-6} />
      <g transform="rotate(10 166 60)">
        <rect x="145" y="26" width="38" height="54" rx="5" fill="var(--mascot-cream)" stroke="var(--mascot-accent)" strokeWidth="2.5" />
        <path d="M153 42h22M153 52h22M153 62h14" stroke="var(--mascot-accent)" strokeWidth="2" strokeLinecap="round" />
      </g>
    </>
  ),
  projects: (
    <>
      <SittingBody />
      <Head tilt={8} sweep={-14} />
      <path d="M54 54c0-23 19-38 46-38s46 15 46 38v6H54Z" fill="#ffc247" {...OUTLINE} />
      <path d="M48 60h104" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinecap="round" />
      <g transform="rotate(-38 166 152)">
        <path d="M155 135h16v30h-16z" fill="var(--mascot-fur)" {...OUTLINE} />
        <path d="M155 137c-7 2-11 8-11 14 0 7 5 13 12 13" fill="none" stroke="var(--mascot-accent)" strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  ),
  cv: (
    <>
      <SittingBody />
      <path d="M100 120 78 140l22 22 22-22Z" fill="var(--mascot-cream)" {...OUTLINE} />
      <path d="m100 140-8 10 8 13 8-13Z" fill="var(--mascot-secondary)" />
      <Head tilt={-3} />
      <g>
        <rect x="6" y="148" width="60" height="38" rx="5" fill="var(--mascot-cream)" {...OUTLINE} />
        <path d="M22 160h28M22 170h18" stroke="var(--mascot-accent)" strokeWidth="2" strokeLinecap="round" />
        <path d="M2 188h68" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinecap="round" />
      </g>
    </>
  ),
  reading: (
    <>
      <SittingBody />
      <Head tilt={-8} sweep={6} glasses />
      <g>
        <path d="M100 146c14-8 28-8 42 0v40c-14-8-28-8-42 0-14-8-28-8-42 0v-40c14-8 28-8 42 0Z" fill="var(--mascot-accent)" {...OUTLINE} />
        <path d="M100 146v40" stroke="var(--mascot-cream)" strokeWidth="2" />
        <path d="M70 158h20M70 168h16M110 158h20M112 168h16" stroke="var(--mascot-cream)" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      </g>
    </>
  ),
  sports: (
    <>
      <g stroke="var(--mascot-accent)" strokeWidth="3.5" strokeLinecap="round" opacity="0.75">
        <path d="M4 60h26M0 78h20M6 96h24" />
      </g>
      <g transform="rotate(-12 100 110)">
        <path d="M140 166c22-6 34-22 32-38-1-8-7-11-12-7 5 14-6 25-22 30" fill="var(--mascot-fur)" {...OUTLINE} />
        <path d="M64 128c12-14 30-20 48-18 20 2 34 12 38 26 4 12-2 22-14 26-18 6-40 4-56-6-12-8-16-20-16-28Z" fill="var(--mascot-fur)" {...OUTLINE} />
        <path d="M78 130c8-6 18-8 28-6-8 6-12 14-12 24Z" fill="var(--mascot-cream)" />
        <path d="M86 154c-10 6-18 16-24 30" fill="none" stroke="var(--mascot-fur)" strokeWidth="13" strokeLinecap="round" />
        <path d="M130 150c10 6 18 14 24 26" fill="none" stroke="var(--mascot-fur)" strokeWidth="13" strokeLinecap="round" />
        <path d="M102 158c-4 10-4 20 0 28" fill="none" stroke="var(--mascot-cream)" strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="58" cy="186" rx="14" ry="7" fill="var(--mascot-cream)" {...OUTLINE} />
        <ellipse cx="158" cy="180" rx="14" ry="7" fill="var(--mascot-cream)" {...OUTLINE} />
        <ellipse cx="102" cy="188" rx="13" ry="7" fill="var(--mascot-cream)" {...OUTLINE} />
        <Head tilt={12} sweep={-28} />
      </g>
      <Sparkles />
    </>
  ),
  anime: (
    <>
      <SittingBody />
      <Head tilt={5} sweep={8} />
      <g>
        <rect x="4" y="126" width="58" height="42" rx="8" fill="var(--mascot-accent)" {...OUTLINE} />
        <rect x="11" y="133" width="44" height="28" rx="4" fill="var(--mascot-cream)" />
        <path d="m25 140 17 7-17 7Z" fill="var(--mascot-secondary)" />
        <path d="M22 174h26" stroke="var(--mascot-ink)" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="rotate(8 170 158)">
        <path d="m151 148 7 38h27l7-38Z" fill="var(--mascot-cream)" {...OUTLINE} />
        <g fill="var(--mascot-accent)">
          <circle cx="159" cy="142" r="7" />
          <circle cx="174" cy="137" r="8" />
          <circle cx="189" cy="142" r="6" />
        </g>
      </g>
    </>
  ),
};

export default function Mascot({ page }) {
  return (
    <span className="mascot" aria-hidden="true">
      <svg viewBox="0 0 200 200" role="presentation">
        {SCENES[page] || SCENES.home}
      </svg>
    </span>
  );
}
