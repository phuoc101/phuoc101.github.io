# Agent Guidelines for Personal Academic & Portfolio Website

Guidelines and architecture instructions for developing, maintaining, and customizing the website.

---

## 1. Project Vision & Architecture

The website is a modern **React-based** personal academic portfolio designed for a robotics researcher. It balances high-level academic/engineering professionalism with personal character.

### Core Pillars

1. **React Architecture with Markdown-First Content**:
   - Built with modern React and a fast build tool (e.g., Vite / Next.js).
   - All editable content (bio, publications, reading progress, sports activities, blog/news) is managed through **simple Markdown (`.md`) files with YAML frontmatter**.
   - No code edits required for routine content updates.
2. **Robotics-Themed Main Aesthetics**:
   - Clean, high-precision, professional engineering feel.
   - Color palette: Deep obsidian/slate backgrounds, crisp typography, subtle technical grid/hud accents, cybernetic/robotic accent highlights (e.g., precision cyan, electric blue, or robotics amber/orange), clean telemetry-style badges.
3. **Themed "Other" Section**:
   - Grouped under a dedicated **Other** tab/dropdown in the navigation.
   - Themed distinctly around personal lifestyle & hobbies (active sports & contemplative reading), bringing warm, energetic accents (vibrant athletic orange/coral, warm reading hues) while harmonizing with the overarching aesthetic.

---

## 2. Navigation & Page Structure

```
Site Navigation
├── Home / About (/)                 [Robotics Theme]
├── Publications / Research          [Robotics Theme]
├── Projects                         [Robotics Theme]
├── CV / Experience                  [Robotics Theme]
└── Other (Dropdown / Tab)           [Lifestyle / Personal Theme]
    ├── Reading List (/other/reading)
    └── Sports (/other/sports)
```

### Page Specifications

#### 1. Reading List (`/other/reading` or `/reading`)

- **Visual Progress Tracking**: Each book/paper/article displays reading status and visual progress bars (e.g., `in-progress` with percentage or page count `p. 180 / 320`, `completed`, `planned / queue`).
- **Card / List View**: Clean cards featuring cover image, title, author, rating/tags, date finished, and markdown notes/review.
- **Filtering**: Filter by status (`Currently Reading`, `Completed`, `Want to Read`) and category (e.g., Robotics/Tech, Non-fiction, Sci-Fi).
- **Markdown Data Source**: Stored in simple markdown files (e.g., `content/reading/*.md` or `content/reading.md`) with easy frontmatter.

#### 2. Sports (`/other/sports` or `/sports`)

- **Strava Integration**: Direct link/badge to user's Strava profile, showcasing running/cycling profile and stats.
- **Badminton Playlist**: Embedded video player or interactive playlist card linking to the user's badminton channel playlist.
- **Running Section**:
  - **Finished Runs**: Completed races/runs (marathons, half marathons, 10Ks, trail runs) with date, event name, distance, chip time, pace, and race recaps.
  - **Upcoming Runs**: Registered/targeted upcoming events with countdowns, target dates, and goal times.
  - **Bucket List Runs**: Dream runs/challenges (e.g., UTMB, Boston Marathon, scenic ultra trails) with target horizon and notes.
- **Markdown Data Source**: Stored in `content/sports/` or `content/sports.md` with simple frontmatter lists.

---

## 3. Content Authoring (Markdown Input)

Agents and users must maintain markdown simplicity. All content parsers should tolerate standard Markdown with YAML frontmatter.

### Example: Reading List Item (`content/reading/example-book.md`)

```markdown
---
title: "Designing Mobile Autonomous Robots"
author: "John M. Holland"
status: "in-progress" # options: reading, completed, planned
progress: 65 # percentage (0-100)
currentPage: 234
totalPages: 360
cover: "/assets/img/reading/robots.jpg"
startDate: "2026-10-01"
tags: ["Robotics", "Engineering"]
---

Key takeaways and ongoing chapter notes can be written freely in standard markdown here.
```

### Example: Sports Entry (`content/sports/runs.md`)

```markdown
---
strava_url: "https://www.strava.com/athletes/YOUR_ID"
badminton_playlist_url: "https://www.youtube.com/playlist?list=YOUR_PLAYLIST_ID"

finished_runs:
  - name: "Berlin Half Marathon"
    date: "2026-04-05"
    distance: "21.1 km"
    time: "01:38:45"
    notes: "Personal best! Great weather and pacing."

upcoming_runs:
  - name: "Amsterdam Marathon"
    date: "2026-10-18"
    distance: "42.2 km"
    goal_time: "Sub 3:30"
    status: "Training"

bucket_list_runs:
  - name: "UTMB OCC"
    distance: "55 km"
    location: "Chamonix, France"
    notes: "Requires qualifying stones."
---

# Sports & Training Notes

Write any extra training logs, badminton match recaps, or gear reviews in markdown below.
```

---

## 4. Design & Theming Guidelines

### Main Pages: Robotics Theme

- **Feel**: Precise, high-tech, academic, modular.
- **UI Elements**:
  - Crisp borders with subtle glowing accents (`border-cyan-500/30`, `hover:border-cyan-400`).
  - Monospace tags for technical metadata (e.g., dates, DOIs, tech stack).
  - Status telemetry badges (e.g., `[SYS: ONLINE]`, `[STATUS: IN_REVIEW]`).
  - Dark mode by default with elegant light mode support.

### "Other" Pages: Personal Interests Theme

- **Feel**: Energetic, athletic, inviting, dynamic.
- **UI Elements**:
  - Energetic color highlights: Athletic orange/coral, runner's electric lime, or warm reading paper tones.
  - Interactive progress bars with animated fill states.
  - Interactive badges for race milestones and reading status.
  - Fluid card layouts for YouTube embeds, Strava stats, and book shelves.

---

## 5. Development Workflow & Commands

### Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Docker

```bash
# Production container (Nginx on http://localhost:8080)
docker compose up --build

# Development container with hot-reload (http://localhost:5173)
docker compose --profile dev up dev

# Build and run image directly
docker build -t phuoc101-portfolio .
docker run --rm -p 8080:80 phuoc101-portfolio
```

### Code Quality & Formatting

```bash
# Format code and markdown
npx prettier . --write

# Lint checks
npm run lint
```

---

## 6. Rules for AI Agents

1. **Preserve User Content**: Never overwrite or delete existing publication entries, bio info, news, or assets without migrating them into the new format.
2. **Keep Markdown Input Intuitive**: Never force users to edit React code just to add a book, run, news item, or publication. Always provide or maintain a clean markdown or frontmatter structure.
3. **Follow the Theme Separation**: Ensure the main portfolio retains a sleek, professional robotics engineering identity, while the "Other" section feels dedicated to athletic and personal interests.
4. **Responsive & Accessible**: Ensure mobile responsiveness for all tables, race cards, book grids, and video embeds. Maintain semantic HTML and accessible contrast ratios.
5. **Clean Git Practices**: Write concise, descriptive commit messages matching conventional commits (e.g., `feat: add reading list progress tracker`, `style: apply robotics theme to navbar`).
