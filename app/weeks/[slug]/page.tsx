import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJournalWeeks } from "@/lib/journal";
import { getProjects } from "@/lib/projects";
import { weekColour } from "@/content/week-colours";
import { Chapter } from "@/components/chapter/chapter";

type Props = { params: Promise<{ slug: string }> };

// Only the 15 weeks in the viewbook are valid pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return getJournalWeeks().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const week = getJournalWeeks().find((w) => w.slug === slug);
  if (!week) return {};
  return { title: `${week.label} · ${week.heading}`, description: week.entry.introduction.replace(/\*/g, "") || week.subtitle || week.topic };
}

const PROJECT_WEEK: Record<number, string> = { 8: "first-project", 13: "final-project" };

/** One week on its own page: the same chapter as on the home page, leading on to the next week's page. */
export default async function WeekPage({ params }: Props) {
  const { slug } = await params;
  const weeks = getJournalWeeks();
  const index = weeks.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();
  const week = weeks[index];
  const next = weeks[index + 1];
  const p = getProjects().find((x) => x.slug === PROJECT_WEEK[week.id]);

  return (
    <Chapter
      week={week}
      titleAs="h1"
      project={p && { href: `/projects/${p.slug}`, title: p.ourTitle || p.title, text: `${p.weeks} · ${p.team} · ${p.weight.split(" (")[0]}` }}
      next={
        next
          ? {
              href: `/weeks/${next.slug}`,
              kicker: `Next · ${next.label}${next.dateLabel ? ` · ${next.dateLabel}` : ""}`,
              title: next.heading,
              sub: next.headingIsTopic ? next.subtitle : next.topic,
              colour: weekColour(next.id),
            }
          : { href: "/#projects", kicker: "Next · after the fifteen weeks", title: "The two projects" }
      }
    />
  );
}
