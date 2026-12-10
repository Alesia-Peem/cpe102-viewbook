# Photo manifest — Week 1 to Week 16

Source folder: `C:\Users\purin\Downloads\CPE102\Week 1 … Week 16` (originals are never renamed,
moved or edited — the site uses copies in `public/images/weeks/week-XX/`).

Last checked: 10 December 2026.

| Week | Photos in source folder | Copied to the site | Notes |
| --- | --- | --- | --- |
| Week 1 | `766072413_2141027923422594_6113439571840105330_n.jpeg` (added Dec 2026) | `public/images/weeks/week-01/01-colour-houses.jpg` | Top half only, 1152 × 1015: six students in colour-house jerseys at the front of the room. The bottom half (an edit with costume characters) is left out. Used as the Week 1 opener. |
| Week 1 | `769222284_2141030570088996_5586930292898448471_n.jpg` (earlier, no longer in the source folder) | `public/images/weeks/week-01/` (same name) | 1536 × 2048, portrait 3:4. Classroom: a seated student wearing a white hard hat. |
| Week 2 | — | — | No photos yet |
| Week 3 | — | — | No photos yet |
| Week 4 | — | — | No photos yet |
| Week 5 | — | — | No photos yet |
| Week 6 | — | — | No photos yet |
| Week 7 | — | — | No photos yet |
| Week 8 | — | — | No photos yet |
| Week 9 | — | — | No photos yet |
| Week 10 | — | — | No photos yet |
| Week 11 | — | — | No photos yet |
| Week 12 | — | — | No photos yet |
| Week 13 | — | — | No photos yet |
| Week 14 | — | — | No photos yet |
| Week 15 | — | — | No photos yet |
| Week 16 | — | — | No photos yet |

Duplicates / near-duplicates: none.

## Adding photos for a week

1. Copy the photos into `public/images/weeks/week-07/` (any of .jpg .jpeg .png .webp .avif).
2. Either leave `photos: []` in `data/weeks.ts` (every photo in the folder is used, sorted by file
   name — name them `01.jpg`, `02.jpg` … to control the order), **or** list the paths you want in
   `photos` and their `captions` in the same order.
3. The week's layout adapts automatically to how many photos it has and whether they are portrait
   or landscape. Nothing else needs to change.
