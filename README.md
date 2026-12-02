# Personal Academic Portfolio (React + Markdown)

A robotics-themed academic portfolio built with **React + Vite**. All editable
content lives in plain **Markdown files with YAML frontmatter** in `content/` —
adding a book, a race, a paper or a news item never requires touching React code.

The main pages use a flat, friendly Material-style look (violet, coral and teal)
with a light default and a dark variant. The `Other` section switches to warmer
palettes for the reading list, anime list and sports pages. Every page carries a
border collie mascot beside the headline and animated object wallpaper.

## Quickstart

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Node 20.19+ (or 22+) is required.

## Docker

Production (multi-stage build: Node → nginx):

```bash
docker compose up --build        # site at http://localhost:8080
```

Development with hot reload:

```bash
docker compose --profile dev up dev   # site at http://localhost:5173
```

You can also build/run the image directly:

```bash
docker build -t phuoc101-portfolio .
docker run --rm -p 8080:80 phuoc101-portfolio
```

`nginx.conf` adds a single-page-app fallback so direct links such as
`/other/reading` work when the container serves the site.

## Where to edit content

Everything you would normally edit is in `content/`:

| File / folder                                                                      | What it controls                                                        |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `content/site.md`                                                                  | Name, role, subtitle, location, email, social URLs, CV PDF, footer text |
| `content/pages/about.md`                                                           | The bio on the home page                                                |
| `content/pages/publications.md`, `projects.md`, `cv.md`, `reading.md`, `sports.md` | Page introductions                                                      |
| `content/news/*.md`                                                                | Announcements shown on the home page                                    |
| `content/publications/*.md`                                                        | One file per publication                                                |
| `content/projects/*.md`                                                            | One file per project                                                    |
| `content/cv/cv.md`                                                                 | Education, experience, skills, languages, references                    |
| `content/reading/*.md`                                                             | One file per book, with reading progress                                |
| `content/anime/*.md`                                                               | One file per anime/manga/movie, with watch progress                     |
| `content/sports/runs.md`                                                           | Strava link and all three run lists                                     |

Add a new `.md` file to a folder and it appears on the site automatically.
Delete a file to remove the entry. No build configuration needed.

### Reading list

`content/reading/book.md`:

```markdown
---
title: "Probabilistic Robotics"
author: "Sebastian Thrun, Wolfram Burgard & Dieter Fox"
status: "in-progress" # reading | completed | planned
progress: 65 # percentage — or omit and use currentPage / totalPages
currentPage: 234
totalPages: 360
startDate: "2026-09-02"
tags: ["Robotics", "Engineering"]
---

Markdown notes and takeaways go below the frontmatter. They appear in the
"Notes & takeaways" expander on the card.
```

Supported status aliases: `reading` / `in-progress`, `completed` / `finished`,
`planned` / `want-to-read`. If `progress` is omitted, it is calculated from
`currentPage / totalPages`. An optional `cover` field accepts an image path
(e.g. `/assets/img/books/robotics.jpg`); without it a generated cover is used.

### Sports

`content/sports/runs.md` holds the three run lists and the external links:

```markdown
---
strava_url: "https://www.strava.com/athletes/YOUR_ID"

finished_runs:
  - name: "Helsinki Half Marathon"
    date: "2026-09-13"
    location: "Helsinki, Finland"
    distance: "21.1 km"
    time: "01:38:45"
    pace: "4:40 /km"
    notes: "Negative split and a strong final 5K."

upcoming_runs:
  - name: "Rotterdam Marathon"
    date: "2027-04-18"
    distance: "42.2 km"
    goal_time: "Sub 3:30"
    status: "Training"

bucket_list_runs:
  - name: "UTMB OCC"
    distance: "55 km"
    location: "Chamonix, France"
    horizon: "2028+"
---
```

Upcoming runs automatically show a countdown to race day, and the summary bar
adds up the distances of finished runs.

Anime entries use `title`, `type` (`Anime`, `Manga` or `Movie`), `status`
(`watching`, `completed` or `planned`), `progress`, `current` / `total` (plus an
optional `unit`), `studio`, `year`, `rating`, `tags`, and a markdown body for
notes. The page filters by status and type and shows progress bars.

> **Before publishing:** the sample books, anime and races are illustrative
> examples, and the Strava / YouTube links are placeholders containing
> `YOUR_...`. Replace them with your own data and URLs in the markdown files above.

### Publications, projects and news

Each publication file uses frontmatter for metadata (title, authors, venue,
year, DOI, PDF/code/video/dataset links, tags, `selected`) and its abstract as
the markdown body. Project files use `title`, `year`, `category`, `tags`,
`github`, `video`, `url`, and a markdown description. News files use `title`,
`date`, `category`, and a markdown body.

## Theming

`src/styles/global.css` defines CSS custom properties for a flat, friendly
Material-inspired look: solid colors, rounded cards, soft elevation shadows and
no gradients or glows. Light mode is the default; the header toggle switches to
a flat dark variant and persists the choice in localStorage. The `html` element
gets `data-section="main|other"`, `data-page="..."` and `data-theme="dark|light"`
from the router. Main pages use violet/coral/teal accents; `Other` pages switch
to warm amber (reading) and coral/lime (sports) palettes.

The wallpaper is an animated SVG layer (`src/components/Backdrop.jsx`) with
**eight flat, multi-colour object drawings** per page (`wallpaperIcons.jsx`):
open books with bookmarks, paper planes, laptops, coffee cups, graduation caps,
gears, dumbbells, lightning bolts, running shoes, TVs, popcorn boxes, flowers,
badminton rackets and shuttlecocks, a runner, a mountain, a swimmer, waves and
a barbell. Each slot pairs a 12-point base shape with a real object icon: the
base **morphs** into the next page's shape over ~0.85s while the object icons
**crossfade** above it, and all three colours of every object fade smoothly to
the new palette. The professional → fun (`Other`) transition also crossfades two
ambient gradient layers, and registered CSS custom properties fade the page
background, surfaces and accents instead of snapping. Dark mode and
`prefers-reduced-motion` are handled the same way.

The **penguin mascot** is a flat anime-style illustration sitting next to each
page headline: a nerdy tech-bro penguin in sunglasses, trying a little too hard
to look cool. One pose per page lives in
`public/assets/img/mascots/penguin-*.png` (transparent cut-outs) and is wired up
in `src/components/Mascot.jsx`, so a pose is swapped just by replacing the PNG
or repointing the entry. Each version matches its page: a Finnish master's
teekkarilakki (white student cap with a black visor), a "Making robots read the
room" T-shirt, a laptop wired to a floating robot, a badminton racket and a
hiking backpack (home), paper and microphone
(publications), typing on a laptop wired to a robot (projects), blazer, badge and
diploma (CV), reading a book (reading), running in neon running shoes (sports),
and hugging an anime body pillow with a deadpan face (anime). Switching tabs
slides the new page in while the text fades a touch slower.

The home page mascot is also a **button**: clicking the penguin pops a speech
bubble with a random fact from the `fun_facts` list in
`content/pages/about.md` (add or edit facts in Markdown, no code edits), and
"Another one" in the bubble draws a different fact. On wide screens the bubble
floats above the penguin; below 1000px it sits under the headline so it never
covers the intro text.

## Assets

Static files are served from `public/`. The profile photo, CV PDF, publication
previews and paper PDFs live there; reference new images as `/assets/img/...`
from markdown or frontmatter.

## Deployment

`.github/workflows/deploy.yml` installs dependencies, runs `npm run build`, and
deploys `dist/` to GitHub Pages via the official Pages actions. In the
repository settings, set **Settings → Pages → Build and deployment → Source** to
**GitHub Actions**.

The site started life as a Jekyll theme; all of its content now lives in
`content/`, and the old Jekyll files have been removed.
