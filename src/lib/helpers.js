export function formatDate(value, options = { year: "numeric", month: "short", day: "numeric" }) {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("en-US", options).format(date);
}

export function formatRange(start, end) {
  if (!start && !end) return "";
  if (!end || end === "Present" || end === "present") return `${start} — Present`;
  return `${start} — ${end}`;
}

export function daysUntil(value) {
  if (!value) return null;
  const target = new Date(String(value));
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target.setHours(0, 0, 0, 0) - today.getTime()) / 86400000);
}

const STATUS_MAP = {
  reading: { key: "reading", label: "Currently Reading" },
  "in-progress": { key: "reading", label: "Currently Reading" },
  in_progress: { key: "reading", label: "Currently Reading" },
  completed: { key: "completed", label: "Completed" },
  finished: { key: "completed", label: "Completed" },
  done: { key: "completed", label: "Completed" },
  planned: { key: "planned", label: "Want to Read" },
  "want-to-read": { key: "planned", label: "Want to Read" },
  queue: { key: "planned", label: "Want to Read" },
};

export function readingStatus(status) {
  return (
    STATUS_MAP[String(status || "").toLowerCase()] || {
      key: "planned",
      label: "Want to Read",
    }
  );
}

/**
 * Ratings are written either as a bare number ("5") or as "4/5", and a few
 * favourites go past the scale ("6/5"). Returns null when there is no rating.
 */
export function parseRating(rating) {
  if (rating === undefined || rating === null || rating === "") return null;
  const match = String(rating).match(/(-?\d+(?:\.\d+)?)\s*(?:\/\s*(\d+(?:\.\d+)?))?/);
  if (!match) return null;
  const value = Number(match[1]);
  const max = match[2] ? Number(match[2]) : 5;
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return null;
  return { value, max };
}

export function readingProgress(book) {
  if (book.progress !== undefined && book.progress !== null) {
    return Math.max(0, Math.min(100, Number(book.progress) || 0));
  }
  if (book.currentPage && book.totalPages) {
    return Math.max(0, Math.min(100, Math.round((book.currentPage / book.totalPages) * 100)));
  }
  if (readingStatus(book.status).key === "completed") return 100;
  return 0;
}

export function parseDistance(distance) {
  const match = String(distance || "").match(/([\d.,]+)\s*km/i);
  return match ? Number(match[1].replace(",", ".")) : 0;
}

export function initials(title = "") {
  return String(title)
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

export function hashHue(text = "") {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(hash) % 360;
}
