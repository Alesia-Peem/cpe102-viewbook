/**
 * Session times and rooms from the official "CPE 102 Class Schedule for 2026" (syllabus, page 4).
 * Weeks 1–13: Thursday and Friday, four sections. Weeks 14–16: one session for all sections.
 */
type Sessions = { when: string; sections: string; room: string };

const weekly: Sessions = {
  when: "Thu 8.30–12.20 (A) · 13.30–17.20 (B)\nFri 8.30–12.20 (C) · 13.30–17.20 (D)",
  sections: "A–D",
  room: "CPE 1114",
};

export const sessions: Record<number, Sessions> = {
  ...Object.fromEntries(Array.from({ length: 13 }, (_, i) => [i + 1, weekly])),
  14: { when: "Mon 13.30–17.20", sections: "A–D together", room: "To be announced" },
  15: { when: "Fri 8.30–12.20", sections: "A–D together", room: "To be announced" },
  16: { when: "Mon 8.30–12.20", sections: "A–D together", room: "To be announced" },
};

/** Topic filters for the week list in the hero (our grouping, not the syllabus's). */
export const weekTags: Record<number, string[]> = {
  1: ["Design", "Teamwork"],
  2: ["Teamwork"],
  3: ["Design"],
  4: ["Hardware"],
  5: ["AI"],
  6: ["AI", "Software"],
  7: ["Hardware", "Software"],
  8: ["Projects", "Hardware"],
  9: ["Exams"],
  10: ["Software"],
  11: ["Security"],
  12: ["Software"],
  13: ["Projects"],
  14: ["Teamwork"],
  15: ["Exams"],
  16: ["Projects"],
};

export const tagOrder = ["All", "Design", "Hardware", "Software", "AI", "Security", "Teamwork", "Projects", "Exams"];
