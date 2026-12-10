/**
 * Work-in-progress slots (dashed boxes showing where a photo or your own text goes, with the
 * file to edit) are shown while you run `npm run dev`, and hidden on the published site.
 * To see them on a deployed preview, set NEXT_PUBLIC_SHOW_SLOTS=1 in that environment.
 */
export const showSlots = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_SLOTS === "1";
