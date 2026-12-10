"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The topic chips above the week list: picking one hides the weeks without that tag.
 * The cards themselves are rendered on the server and passed in as children.
 */
export function HeroWeeks({ tags, children }: { tags: string[]; children: React.ReactNode }) {
  const [tag, setTag] = useState("All");
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.querySelectorAll<HTMLElement>("[data-tags]").forEach((card) => {
      card.hidden = tag !== "All" && !card.dataset.tags?.split(",").includes(tag);
    });
    list.current?.scrollTo({ top: 0 });
  }, [tag]);

  return (
    <>
      <div className="hero-tags" role="group" aria-label="Filter weeks by topic">
        {tags.map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={tag === t} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="hero-list" ref={list} aria-label="The 16 weeks">
        {children}
      </div>
    </>
  );
}
