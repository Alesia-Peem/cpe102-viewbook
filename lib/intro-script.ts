export const INTRO_KEY = "cpe102-intro";

/**
 * Runs before the home page is painted (a plain script in the HTML, see app/page.tsx): marks the
 * intro (components/hero/intro.tsx) as already seen for the rest of the visit, and for "reduce
 * motion", so returning readers never see it flash.
 */
export const introScript = `try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-seen")}catch(e){document.documentElement.classList.add("intro-seen")}`;
