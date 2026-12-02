import YAML from "yaml";

/**
 * Every markdown file under /content is compiled into the bundle at build
 * time. To add content, just drop a new .md file into the matching folder —
 * no React edits required.
 */
const files = import.meta.glob("../../content/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:[ \t]*\r?\n|$)/;

function parse(raw, path) {
  const match = FRONTMATTER.exec(raw);
  let data = {};
  let body = raw.trim();

  if (match) {
    data = YAML.parse(match[1]) || {};
    body = raw.slice(match[0].length).trim();
  }

  return {
    ...data,
    body,
    path,
    slug: path.split("/").pop().replace(/\.md$/, ""),
  };
}

const all = Object.entries(files).map(([path, raw]) => parse(raw, path));

function inFolder(folder) {
  return all.filter((item) => item.path.includes(`/content/${folder}/`));
}

const dateDesc = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));

export const site = all.find((item) => item.path.endsWith("/content/site.md")) || {};

export const about = all.find((item) => item.path.endsWith("/content/pages/about.md")) || {};

export const news = inFolder("news").sort(dateDesc);

export const publications = inFolder("publications").sort((a, b) => {
  return Number(b.year || 0) - Number(a.year || 0);
});

export const projects = inFolder("projects").sort((a, b) => {
  if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
  return Number(b.year || 0) - Number(a.year || 0);
});

export const pages = Object.fromEntries(inFolder("pages").map((item) => [item.slug, item]));

export const cv = inFolder("cv")[0] || {};

function normalizeAnimeList(doc = {}) {
  const fromFrontmatter = Array.isArray(doc.favorites) ? doc.favorites : [];
  const fromBody =
    !fromFrontmatter.length && doc.body
      ? doc.body
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => /^[-*]\s+/.test(line))
          .map((line) => line.replace(/^[-*]\s+/, "").trim())
      : [];
  const raw = fromFrontmatter.length ? fromFrontmatter : fromBody;
  return raw.map((entry, index) => {
    if (typeof entry === "string") return { slug: `anime-${index}`, title: entry };
    return { slug: `anime-${index}`, ...entry };
  });
}

export const anime = normalizeAnimeList(pages.anime);

const BOOK_STATUS_ORDER = { "in-progress": 0, reading: 0, planned: 1, completed: 2 };

export const books = inFolder("reading").sort((a, b) => {
  const rank = BOOK_STATUS_ORDER[a.status] ?? 3;
  const rankDiff = rank - (BOOK_STATUS_ORDER[b.status] ?? 3);
  if (rankDiff) return rankDiff;
  const byTitle = String(a.title || "").localeCompare(String(b.title || ""));
  // Finished books read newest first, so the latest reads stay on top.
  if (rank === 2) {
    return String(b.finishDate || "").localeCompare(String(a.finishDate || "")) || byTitle;
  }
  return byTitle;
});

export const runsDoc = inFolder("sports")[0] || {};

export const selectedPublications = publications.filter((p) => p.selected);
