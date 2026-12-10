import { getJournalWeeks } from "@/lib/journal";
import { getProjects } from "@/lib/projects";
import { Hero } from "@/components/hero/hero";
import { Intro } from "@/components/hero/intro";
import { introScript } from "@/lib/intro-script";
import { CourseSection } from "@/components/sections/course";
import { ScheduleSection } from "@/components/sections/schedule";
import { ProjectsSection } from "@/components/sections/projects";
import { ReflectionSection, TeamSection } from "@/components/sections/people";
import { Chapter, nextLinkFor } from "@/components/chapter/chapter";

/** Weeks that open a project's page from their chapter. */
const PROJECT_WEEK: Record<number, string> = { 8: "first-project", 13: "final-project" };

export default function Home() {
  const weeks = getJournalWeeks();
  const projects = getProjects();

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
      <noscript>
        <style>{".intro{display:none}"}</style>
      </noscript>
      <Intro />
      <Hero weeks={weeks} />
      <CourseSection />
      <ScheduleSection weeks={weeks} />
      {weeks.map((w, i) => {
        const p = projects.find((x) => x.slug === PROJECT_WEEK[w.id]);
        return (
          <Chapter
            key={w.slug}
            week={w}
            next={nextLinkFor(weeks[i + 1], { href: "#projects", kicker: "Next · after the fifteen weeks", title: "The two projects" })}
            project={p && { href: `/projects/${p.slug}`, title: p.ourTitle || p.title, text: `${p.weeks} · ${p.team} · ${p.weight.split(" (")[0]}` }}
          />
        );
      })}
      <ProjectsSection projects={projects} />
      <ReflectionSection />
      <TeamSection />
    </>
  );
}
