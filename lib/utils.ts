// Browser-safe helpers only (imported by client components). File-system helpers live in lib/images.ts.
/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** "2026-01-15" → "15 January 2026" (long) or "15 Jan 2026" (short). Undefined for empty input. */
export function formatDate(date?: string, style: "long" | "short" = "long") {
  if (!date) return undefined;
  const d = new Date(date.includes("T") ? date : `${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: style, year: "numeric" });
}

/** Compact range: "7 Jan – 28 Jan 2026", or "3 Dec 2025 – 28 Jan 2026" across years. */
export function formatDateRange(start: string, end: string) {
  const a = new Date(`${start}T00:00:00`);
  const b = new Date(`${end}T00:00:00`);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return `${start} – ${end}`;
  const short = (d: Date, year: boolean) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(year ? { year: "numeric" } : {}) }).replace("Sept", "Sep");
  // Same month: "6–7 Aug 2026" (some ICU versions write "Sept": keep three letters)
  if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) return `${a.getDate()}–${short(b, true)}`;
  return `${short(a, a.getFullYear() !== b.getFullYear())} – ${short(b, true)}`;
}

/** "7" → "07" */
export function padWeek(n: number) {
  return String(n).padStart(2, "0");
}

/** Extract a YouTube video id from a URL or return the id as-is. */
export function youtubeId(input: string) {
  const m = input.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : input.trim();
}
