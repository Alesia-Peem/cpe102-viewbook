# CPE102 Viewbook: Engineering Exploration (Team D01)

The Viewbook assignment for CPE102 Engineering Exploration (KMUTT Computer Engineering,
semester 1/2569): a website that walks next year's students through the course week by week,
the two team projects, and our attitude towards the course.

One long page, in this order:

1. **Hero**: a particle cloud in the shape of the Week 3 Spacer part (`Spacer (1).step`) that
   follows the cursor, with the 16 weeks listed on the left (filter them by topic) and the course
   in short on the right.
2. **The course**: the syllabus description, key numbers, instructors, grading, learning outcomes.
3. **Class schedule**: the official 2026 schedule as a table; each row opens its week.
4. **16 week chapters**: each opens full-screen on the week's first photo (or its animated line
   drawing until photos arrive); a reading page slides up over it with the week's text, what the
   class covered, the week's facts, the photo row, and a link on to the next week.
5. **The two projects**, **our attitude towards the course**, **the team**.

Each week also has its own page (`/weeks/week-07`), and each project one (`/projects/first-project`).

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19, TypeScript (strict)
- Plain CSS design system in `app/globals.css` (Tailwind 4 is installed but barely used)
- [three.js](https://threejs.org) for the hero's GPU particle cloud and cursor fluid (`components/hero/`)
- Geist + Geist Mono (Anuphan for Thai), self-hosted via `next/font`

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
npm run lint
```

## Where things go (no code changes needed)

**While you run `npm run dev`, every empty spot shows a dashed box naming the file to edit or the
photo to add.** On the published site those boxes are hidden, so nothing unfinished shows.
(To see them on a Vercel preview, set `NEXT_PUBLIC_SHOW_SLOTS=1` there.)

| What | Where |
| --- | --- |
| A week's photos | `public/images/weeks/week-07/` — the first photo (by name: `01.jpg`, `02.jpg` …) becomes the full-screen opener, all of them go in the photo row. To add captions, list the photos and `captions` in `data/weeks.ts`. |
| A week's text | `data/weeks.ts` — `introduction` and `description` are drafts from the course materials (marked `// Draft from …`); rewrite them in your words. `activities`, `learnings`, `challenges`, `results` fill "In our words". `title` replaces the class topic as the big heading. |
| Course facts per week | `data/syllabus.ts` (topic, dates, instructor, covered, tools) — edit only to correct. Session times and rooms: `content/schedule.ts`. |
| The course in our words, reflection, team | `data/project.ts` → `about.paragraphs`, `reflection.paragraphs`, `team` |
| Team portraits | `public/images/team/member-1.jpg`, `member-2.jpg` … (4:5 portrait) |
| Our two projects | `data/project.ts` → `firstProject`, `finalProject` (name, summary, write-up, links); photos in `public/images/projects/first-project/` (`cover.jpg` = the card picture, the rest = the photo row) |
| Project briefs (from the course) | `content/projects/*.mdx` — edit only to correct |

Photos: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (not `.heic`; export iPhone photos as JPEG).
`content/PHOTOS.md` lists which photo belongs to which week. `content/MATERIALS.md` lists which
course file each fact came from.

## Design

- Black, near-monochrome, monospace labels (adapted from the AXON brief); one accent, KMUTT orange
  `#FA5A28`, used for the current week and a few key marks.
- Each week's colour from the official class schedule (`content/week-colours.ts`) appears only as a
  small square next to its number and as the one highlight inside its drawing.
- The 16 line drawings (`components/drawings/week-XX.tsx`) are drawn from the course materials:
  the Week 3 drawing is the real Spacer part in third-angle projection, Week 8 is the First Project
  arena with the six gemstone colours, and so on.
- Motion: the hero particles, each chapter's title rising in, its drawing drawing itself, the
  opener receding under the reading page, figures counting up once. All of it stops under the
  system's "reduce motion" setting.

## Project structure

```
app/                     layout, home page, /weeks/[slug], /projects/[slug], globals.css
components/
  hero/                  hero layout, week list + topic chips, particle cloud (three.js) + fluid
  chapter/               one week: opener, reading page, facts rail, photo row + lightbox, next-week link
  drawings/              the 16 animated week drawings + index
  sections/              course, schedule, projects, reflection + team
  site/                  header (week ticks, counter, all-weeks menu), footer
  motion/                the single scroll controller (page-motion.tsx)
content/                 course facts, schedule colours/sessions, project briefs, manifests
data/                    ← your text: weeks.ts, project.ts (+ syllabus.ts course facts)
lib/                     data loading (weeks, photos, projects), flags
public/images/           ← all photos
```

## Deployment

Ready for [Vercel](https://vercel.com) with the default settings. `NEXT_PUBLIC_SITE_URL` overrides
the address used in metadata (otherwise the Vercel production domain is used).
