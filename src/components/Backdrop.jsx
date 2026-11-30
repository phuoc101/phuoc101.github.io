import { useEffect, useRef } from 'react';

// Every icon is drawn with 12 outline points. Because the point count and the
// path commands never change, any icon can morph smoothly into any other.
const round = (n) => Math.round(n * 10) / 10;

function ellipsePoints(rx, ry, cx = 50, cy = 50) {
  return Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return [round(cx + Math.cos(a) * rx), round(cy + Math.sin(a) * ry)];
  });
}

function superPoints(rx, ry, power = 5, cx = 50, cy = 50) {
  const squash = (v) => Math.sign(v) * Math.abs(v) ** (2 / power);
  return Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return [round(cx + squash(Math.cos(a)) * rx), round(cy + squash(Math.sin(a)) * ry)];
  });
}

function polyPoints(vertices) {
  const segments = vertices.map((a, i) => {
    const b = vertices[(i + 1) % vertices.length];
    return { a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1]) };
  });
  const total = segments.reduce((sum, s) => sum + s.len, 0);
  return Array.from({ length: 12 }, (_, i) => {
    let distance = (i / 12) * total;
    for (const { a, b, len } of segments) {
      if (distance <= len) {
        const t = len ? distance / len : 0;
        return [round(a[0] + (b[0] - a[0]) * t), round(a[1] + (b[1] - a[1]) * t)];
      }
      distance -= len;
    }
    return vertices[0];
  });
}

function starPoints(spikes, outer, inner) {
  const vertices = Array.from({ length: spikes * 2 }, (_, i) => {
    const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? inner : outer;
    return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
  });
  return polyPoints(vertices);
}

const ICONS = {
  circle: ellipsePoints(42, 42),
  disc: ellipsePoints(28, 28),
  tile: superPoints(38, 38, 6),
  capsule: superPoints(44, 22, 4),
  leaf: superPoints(42, 24, 4),
  sparkle: starPoints(4, 46, 13),
  star: starPoints(5, 46, 22),
  gear: starPoints(8, 46, 35),
  flower: starPoints(6, 44, 27),
  triangle: polyPoints([[50, 6], [94, 88], [6, 88]]),
  chevron: polyPoints([[20, 8], [76, 50], [20, 92], [4, 92], [60, 50], [4, 8]]),
  book: polyPoints([[50, 26], [6, 16], [6, 76], [50, 90], [94, 76], [94, 16]]),
  paper: polyPoints([[10, 12], [90, 34], [52, 52], [70, 90], [10, 12]]),
  laptop: polyPoints([[16, 18], [84, 18], [84, 68], [94, 82], [6, 82], [16, 68]]),
  dumbbell: polyPoints([
    [6, 40], [20, 40], [20, 28], [32, 28], [32, 44], [68, 44], [68, 28],
    [80, 28], [80, 40], [94, 40], [94, 60], [80, 60], [80, 72], [68, 72],
    [68, 56], [32, 56], [32, 72], [20, 72], [20, 60], [6, 60],
  ]),
  tv: polyPoints([[8, 18], [92, 18], [92, 70], [8, 70]]),
  cup: polyPoints([[16, 26], [76, 26], [70, 80], [26, 80], [82, 38], [82, 30]]),
  cap: polyPoints([[50, 12], [94, 34], [50, 56], [6, 34]]),
  bolt: polyPoints([[56, 6], [24, 54], [46, 54], [38, 94], [78, 40], [54, 40]]),
  shoe: polyPoints([[8, 62], [34, 58], [50, 38], [70, 44], [92, 66], [92, 80], [8, 80]]),
  popcorn: polyPoints([[22, 30], [78, 30], [86, 90], [14, 90]]),
};

const PALETTES = {
  home: ['#6055D8', '#FF6B5E', '#12A89B', '#F5A623'],
  publications: ['#6055D8', '#7B8CF0', '#FF6B5E', '#F5A623'],
  projects: ['#12A89B', '#6055D8', '#FF6B5E', '#F5A623'],
  cv: ['#6055D8', '#F5A623', '#FF6B5E', '#12A89B'],
  reading: ['#E8891C', '#FF6B5E', '#12A89B', '#F2712C'],
  sports: ['#EF5A4F', '#69B93A', '#F5A623', '#6055D8'],
  anime: ['#D63384', '#7B5CF0', '#FF8A3D', '#E0338F'],
};

// x, y, scale, rotation, icon — one per shape slot.
const LAYOUTS = {
  home: [
    [1240, 235, 2.6, -14, 'book'], [975, 165, 1.8, 6, 'sparkle'],
    [1170, 735, 2.2, 8, 'laptop'], [770, 520, 1.6, -18, 'cap'],
    [1330, 520, 1.9, 16, 'paper'], [545, 250, 2.2, 0, 'circle'],
    [305, 800, 1.5, 12, 'star'], [865, 925, 1.8, 22, 'tile'],
  ],
  publications: [
    [1235, 250, 2.6, -10, 'paper'], [1010, 150, 1.8, 10, 'star'],
    [1170, 740, 2.2, 7, 'book'], [755, 470, 1.7, -16, 'cup'],
    [1340, 545, 1.8, 18, 'disc'], [520, 250, 2, 0, 'tile'],
    [300, 820, 1.6, -12, 'sparkle'], [900, 930, 1.7, 20, 'laptop'],
  ],
  projects: [
    [1230, 240, 2.5, 12, 'gear'], [1010, 160, 1.7, -8, 'bolt'],
    [1180, 735, 2.2, -10, 'laptop'], [760, 490, 1.7, 16, 'triangle'],
    [1330, 540, 1.8, -20, 'capsule'], [520, 245, 2.1, 8, 'tile'],
    [300, 810, 1.5, 0, 'disc'], [900, 930, 1.8, 14, 'star'],
  ],
  cv: [
    [1235, 245, 2.5, -8, 'laptop'], [1010, 155, 1.8, 12, 'cap'],
    [1175, 740, 2.1, 6, 'tile'], [765, 490, 1.6, -14, 'triangle'],
    [1330, 540, 1.8, 20, 'cup'], [520, 250, 2.1, 0, 'disc'],
    [300, 810, 1.6, -10, 'star'], [895, 930, 1.7, 16, 'gear'],
  ],
  reading: [
    [1235, 245, 2.6, -12, 'book'], [1015, 155, 1.8, 8, 'cup'],
    [1175, 740, 2.1, 9, 'capsule'], [765, 490, 1.7, -14, 'disc'],
    [1330, 540, 1.7, 16, 'sparkle'], [520, 250, 2, 0, 'tile'],
    [300, 810, 1.6, 12, 'paper'], [895, 930, 1.8, -18, 'book'],
  ],
  sports: [
    [1235, 245, 2.5, -12, 'dumbbell'], [1015, 155, 1.9, 10, 'bolt'],
    [1175, 740, 2.1, 7, 'shoe'], [765, 490, 1.7, -16, 'chevron'],
    [1330, 540, 1.8, 18, 'circle'], [520, 250, 2.1, 0, 'disc'],
    [300, 810, 1.5, -10, 'star'], [895, 930, 1.7, 14, 'capsule'],
  ],
  anime: [
    [1235, 245, 2.6, -10, 'tv'], [1015, 155, 1.8, 12, 'popcorn'],
    [1175, 740, 2.1, 8, 'sparkle'], [765, 490, 1.7, -14, 'book'],
    [1330, 540, 1.8, 18, 'flower'], [520, 250, 2, 0, 'tile'],
    [300, 810, 1.6, -12, 'star'], [895, 930, 1.7, 16, 'circle'],
  ],
};

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
}

function buildTarget(page, theme) {
  const layout = LAYOUTS[page] || LAYOUTS.home;
  const palette = PALETTES[page] || PALETTES.home;
  const lighten = theme === 'dark';
  return layout.map(([x, y, scale, rotate, icon], i) => ({
    points: ICONS[icon].map((point) => [...point]),
    x, y, scale, rotate,
    color: hexToRgb(palette[i % palette.length]).map((c) =>
      lighten ? Math.round(c + (255 - c) * 0.5) : c),
    opacity: lighten ? 0.12 : 0.1,
  }));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpSlot(from, to, t) {
  return {
    points: to.points.map(([x, y], i) => [lerp(from.points[i][0], x, t), lerp(from.points[i][1], y, t)]),
    x: lerp(from.x, to.x, t),
    y: lerp(from.y, to.y, t),
    scale: lerp(from.scale, to.scale, t),
    rotate: lerp(from.rotate, to.rotate, t),
    color: to.color.map((c, i) => lerp(from.color[i], c, t)),
    opacity: lerp(from.opacity, to.opacity, t),
  };
}

function pathFromPoints(points) {
  // Straight edges keep each silhouette crisp and icon-like.
  return `M ${points.map(([x, y]) => `${round(x)} ${round(y)}`).join(' L ')} Z`;
}

const SLOTS = LAYOUTS.home.length;

export default function Backdrop({ page, theme }) {
  const paths = useRef([]);
  const current = useRef(null);

  useEffect(() => {
    const target = buildTarget(page, theme);
    const paint = (state) => {
      state.forEach((slot, i) => {
        const el = paths.current[i];
        if (!el) return;
        el.setAttribute('d', pathFromPoints(slot.points));
        el.setAttribute(
          'transform',
          `translate(${round(slot.x)} ${round(slot.y)}) rotate(${round(slot.rotate)}) scale(${round(slot.scale * 100) / 100}) translate(-50 -50)`,
        );
        el.setAttribute('fill', `rgb(${slot.color.map(Math.round).join(',')})`);
        el.setAttribute('fill-opacity', round(slot.opacity));
      });
    };

    if (!current.current) {
      current.current = target;
      paint(target);
      return undefined;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0 : 850;
    const from = current.current;
    const start = performance.now();
    let frame;

    const step = (now) => {
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      const state = from.map((slot, i) => lerpSlot(slot, target[i], eased));
      paint(state);
      current.current = state;
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [page, theme]);

  return (
    <div className="page-backdrop" aria-hidden="true">
      <svg viewBox="0 0 1400 1000" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: SLOTS }, (_, i) => (
          <path key={i} ref={(el) => { paths.current[i] = el; }} />
        ))}
      </svg>
    </div>
  );
}
