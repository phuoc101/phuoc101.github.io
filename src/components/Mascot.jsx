// A single-colour border collie silhouette used beside page headlines.
// The SVG is applied as a CSS mask so its colour follows the page palette.
export default function Mascot({ page }) {
  return (
    <span
      className="mascot"
      aria-hidden="true"
      style={{ '--mascot-art': `url('/assets/mascot/${page}.svg')` }}
    />
  );
}
