import type { ProjectContent, ProjectEntry } from "@/types/content";

/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR PROJECT TEXT — everything outside the weekly journal.
 * ─────────────────────────────────────────────────────────────
 *  • Leave any field empty ("" or []) — the site shows a tidy placeholder.
 *  • Paragraphs: one string per paragraph, or a blank line ("\n\n") inside `description`.
 *  • Photos: paths inside /public, e.g. "/images/projects/first-project/robot.jpg".
 *    Or simply save photos in the folder named next to each section below — an empty
 *    list means the folder is used.
 *  • The weekly journal lives in data/weeks.ts. Course facts (syllabus, rules, scoring)
 *    live in content/course.ts and content/projects/*.mdx — edit those only to correct them.
 */
const project = (): ProjectEntry => ({
  title: "",
  summary: "",
  description: "",
  photos: [],
  captions: [],
  videos: [], // [{ url: "https://youtu.be/…", title: "Competition run" }]
  links: [], // [{ label: "Source code", href: "https://github.com/…" }]
});

export const projectContent: ProjectContent = {
  /** Short line under the big title on the home page. */
  tagline: "Fifteen weeks of CPE102, written up by Team D01 for next year's freshies",

  /** Home page main photograph. Empty → public/images/hero/hero.jpg, else the first journal photo. */
  heroPhoto: "",

  about: {
    /** The course in your own words (shown under the syllabus quote). */
    paragraphs: [
      "CPE102 is where first-year computer engineering stops being a timetable and turns into a lab. Fifteen weeks in room CPE 1114, and almost every week a new topic: technical drawing and CAD, ESP32 embedded systems, AI and machine learning, natural language processing, programming, a game in Unity, network security and a web server on Linux.",
      "The lectures live as videos in the course's Facebook group, so class time is for doing. Two projects run through the semester: the First Project, a gemstone-sorting robot that every colour house built before the midterm, and the Final Project, which our team of four turned into ResearchPilot.",
    ],
    /** Empty → public/images/about/about.jpg */
    photo: "",
  },

  reflection: {
    /** "Our attitude towards the course" — the first paragraph is set large.
     *  DRAFT (10 Dec), built only from what the weeks already say — the team should read it and
     *  change anything that isn't how we really feel. */
    paragraphs: [
      "We came in expecting lectures. We left having built a robot, a game, a web server and a research app, and knowing that working together is a skill too.",
      "The lessons that stuck were the simple ones. Solve the right problem, not the first one you see. A good plan is not one that never changes; it helps the team adapt when things change, and our robot's design changed halfway. Different people make better teams. And on Game Day we took the L and kept the lesson: teamwork is communication.",
      "If we could tell next year's freshies one thing, it would be the line from week 1: less sitting and listening, more doing. Show up to the lab, try it with your hands, break it, fix it. That is the whole course.",
    ],
  },

  /** Team D01. Add or remove members. Empty photo → public/images/team/member-1.jpg, member-2.jpg … */
  team: [
    { name: "Chanavee Pimprong", detail: "Top · 69070503412", photo: "/images/team/chanavee.jpg" },
    { name: "Purinat Yothinwat", detail: "Peem · 69070503437", photo: "/images/team/purinat-2.jpg" },
    { name: "Sirapob Techatipagorn", detail: "Geetong · 69070503449", photo: "/images/team/sirapob.jpg" },
    { name: "Arkkarawin Rujiprach", detail: "Z · 69070503454", photo: "/images/team/arkkarawin.jpg" },
  ],

  /** The First Project — the gemstone colour sorting robot (weeks 1–8). Photos: public/images/projects/first-project/ */
  /** The First Project (weeks 1–8). Team D01 came from two houses, Orange D and Gray D (confirmed 10 Dec).
   *  Facts from Orange D's presentation (week-08/deck), data/weeks.ts → week 8 and the results of 5 Oct. */
  firstProject: {
    ...project(),
    summary: "Team D01 came from two colour houses, Orange D and Gray D. This is Orange D's gemstone-sorting robot: gesture control in manual mode, its own program in autonomous mode, and a gripper redesigned halfway.",
    description: `The four of us in Team D01 came from two houses in section D, Orange D and Gray D. This write-up follows Orange D's robot, from its presentation. The house of seven split into three roles. CAD (Mo, Plu and Buta) designed the gripper and made the parts on the 3D printer and the laser cutter. Robot (Tai and Peem) assembled the robot, made the mechanical adjustments and ran the tests. Coding (Bell and Khaotang) wrote the gripper control, the gesture control and the gem colour scanning.

The plan ran on a tight clock. From 7 to 10 September we brainstormed ideas, from 14 to 18 September we designed the parts in Onshape, from 21 to 28 September we coded the gesture control and the autonomous mode, and from 29 September to 1 October we tested on the field.

The first design did not make it. We switched to a servo-driven gripper with EPE foam on its jaws and a tag on top, built on the A4-sized two-wheel base with the ESP32 and two servos that every house got.

Four problems, four fixes. The CAD model did not match the real parts, so we learned to check every measurement. Printing at INNO-X took too long, so we planned before printing anything. The servo overheated, so we made its job less demanding. And the HuskyLens camera was too hard to train, so we stopped using it.

Sections C and D competed on 2 October: three five-minute rounds (manual, autonomous and the team's choice), then a ten-minute presentation with questions. Orange D finished with an A and Gray D with a B+. Orange D's slides are below.`,
    photos: [
      "/images/weeks/week-08/11-robot-build.jpg",
      "/images/weeks/week-08/19-robot.jpg",
      "/images/weeks/week-08/16-floor-test.jpg",
    ],
    captions: ["Wiring the base: ESP32, servos and wheels", "The finished robot", "A floor test on paper colour areas"],
  },

  /** The Final Project (Week 9 – 14 December). Facts from our progress presentation deck (20 Nov 2026). */
  finalProject: {
    ...project(),
    title: "ResearchPilot",
    summary: "An AI-assisted workspace that takes a student research team from first idea to final delivery, in one place.",
    description: `ResearchPilot is our final project: one workspace for student research teams at KMUTT and their advisors. You start a project and invite the team, the AI helps shape the idea into a proposal, finds related papers, matches you with an advisor who fits the topic and splits the work by each member's skills — then the team tracks it all to delivery.

Why build it? Every research team hits the same three questions in week 1: who can supervise us, which grants fit us, and what do we do first? We asked 20 KMUTT students on 17 November. 15 said finding an advisor was hard, 18 weren't sure which grants fit them, and 16 use three or more apps for one project. Notion is great for tasks, Google Scholar for papers, LINE and Drive for files — but nothing connects them, and none of them finds you an advisor.

So ResearchPilot has five modules. Project & Team keeps the brief, invites and roles in one place. Tasks has owners, deadlines and a timeline where you drag a bar to move a task, and it warns when someone has more than five tasks. Documents & Research keeps files and papers, with AI answers that show their sources. AdvisorMatch searches KMUTT advisors by topic and drafts the first message. Scholarships & Grants finds the funding that fits, with deadlines — that one is Phase 3, after the MVP.

Under the hood: Next.js and TypeScript running on Cloudflare, Supabase for data, login and files, Gemini through Cloudflare AI Gateway, papers from OpenAlex and advisor profiles from KMUTT data. Two rules for the AI: every answer shows its sources, and the AI only drafts — a person confirms before anything is saved or sent. Row-level security means non-members see nothing in a workspace.

Each of us owned one area: Z (Arkkarawin) the database and core, Top (Chanavee) the AI features, Peem (Purinat) the tasks and Geetong (Sirapob) the accounts, with code review and CI shared by the team. At the progress presentation on 20 November, 14 of 18 tasks were done and nothing was late; what was left was code review, repo and CI, debugging and the final presentation.`,
    photos: [
      "/images/weeks/week-13/01-progress-presentation.jpg",
      "/images/weeks/week-13/03-presenting.jpg",
      "/images/weeks/week-13/04-presenting.jpg",
    ],
    captions: [
      "Team D01 at the progress presentation, 20 November",
      "The survey: 16 of 20 students use three or more apps for one project",
      "The five modules: A to D done, scholarships in Phase 3",
    ],
    // The test version the team deployed (sign up or log in with Google). The GitHub repo is private, so no link.
    links: [{ label: "Try ResearchPilot, test version", href: "https://researchpilot-product-test.ruijtech59.workers.dev/" }],
    live: {
      url: "https://researchpilot-product-test.ruijtech59.workers.dev/",
      title: "Try ResearchPilot",
      note: "The test version, running live. Sign in with a KMUTT account. If signing in doesn't work inside this window, open it in a new tab.",
    },
  },
};
