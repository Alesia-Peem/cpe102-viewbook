/**
 * Each week's colour on the official "CPE 102 Class Schedule for 2026" (syllabus, page 4),
 * sampled from the schedule and evened out slightly so they sit together on black.
 * The site uses them only as a small square next to the week number (and as the one
 * highlight inside that week's drawing) — never as backgrounds.
 */
export const weekColours: Record<number, string> = {
  1: "#2F74D0",
  2: "#F2D90F",
  3: "#8FCB55",
  4: "#1EAEE6",
  5: "#D2731F",
  6: "#22D3B4",
  7: "#B97BE8",
  8: "#F0403A",
  9: "#F4E57E",
  10: "#22A95C",
  11: "#AEB3BB",
  12: "#F5B92A",
  13: "#F6C6A2",
  14: "#EE6BDF",
  15: "#E23A35",
  16: "#B9BEC6",
};

export const weekColour = (n: number) => weekColours[n] ?? "#AEB3BB";
