import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getJournalWeeks } from "@/lib/journal";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.siteUrl.replace(/\/$/, "");
  return [
    { url: `${base}/` },
    ...getJournalWeeks().map((w) => ({ url: `${base}/weeks/${w.slug}` })),
    ...getProjects().map((p) => ({ url: `${base}/projects/${p.slug}` })),
  ];
}
