import type { WeekEntry } from "@/types/journal";

/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR 16-WEEK JOURNAL — edit this file to fill in each week.
 * ─────────────────────────────────────────────────────────────
 *  • Leave any field empty ("" or []) — the site shows a tidy placeholder.
 *  • title: your own headline for the week. Empty → the class topic is shown.
 *  • description: separate paragraphs with a blank line.
 *  • photos: paths inside /public, e.g. "/images/weeks/week-03/robot.jpg".
 *    Or simply save photos in public/images/weeks/week-03/ — if `photos` is
 *    empty, every photo in that folder is used (sorted by file name).
 *  • captions: one per photo, in the same order. Optional.
 *  Course facts (topic, dates, instructor…) live in data/syllabus.ts.
 *
 *  DRAFTS: every introduction and description below is a first draft written
 *  only from the syllabus and that week's course slides — what the class
 *  covered, not what your team did. Check each one, rewrite it in your own
 *  words, and add your own experience. Activities, challenges, what you
 *  learned, results and milestones are left for you to write.
 */
const empty = (id: number): WeekEntry => ({
  id,
  week: `Week ${String(id).padStart(2, "0")}`,
  title: "",
  introduction: "",
  description: "",
  activities: [],
  challenges: [],
  learnings: [],
  results: [],
  milestones: [],
  photos: [],
  captions: [],
});

export const weeks: WeekEntry[] = [
  {
    ...empty(1),
    // Draft from the syllabus.
    introduction: `The first week introduced the course: what engineers actually do, and how engineering design and analysis fit together.`,
    description: `CPE102 is a hands-on lab course. The lectures are videos in the course's Facebook group, watched before each lab session in room CPE 1114. The first session covered what engineers do and the elements of engineering design and analysis, then explained how the semester would run.

Two pieces of work started this week. The first is the Viewbook — this website — a group assignment that summarises each week's topics so next year's students know what to expect. The second is the First Project: teams of six to seven students from the same colour house were formed to build a gemstone-sorting robot before the midterm.`,
    // Photo copied from Downloads/CPE102/Week 1 (original file unchanged).
    // 01: top half of "766072413_…_n.jpeg" (Downloads/CPE102/Week 1), cropped above the edited bottom half.
    photos: [
      "/images/weeks/week-01/01-colour-houses.jpg",
      "/images/weeks/week-01/769222284_2141030570088996_5586930292898448471_n.jpg",
    ],
    captions: ["", ""],
  },
  {
    ...empty(2),
    // Draft from the guest lecture slides ("CPE 102 - 2026 for Share.pdf").
    introduction: `A guest lecture on working as a team: setting goals, planning, making decisions together and keeping a project on track when things change.`,
    description: `Guest lecturer Tarntip Liuchalermvongs opened with a question for the room: will computer engineers still have jobs in 2030, when AI can write code, design interfaces and debug programs? The session's answer was the skills that stay human — creativity, leadership, communication, ethics, problem solving, critical thinking and teamwork.

Most of the session was group work around one scenario, “The Lost Freshman Challenge”: a new student cannot find their classroom, and class starts in ten minutes. Teams had a few minutes to define the problem and present a solution before new information about the student was revealed — the lesson being that engineers solve the right problem, not the first one they see. A second round turned the idea into a plan with a goal, an owner, a timeline and risks, and then the situation changed again: a good plan is one a team can adapt.

Along the way the lecture covered SMART goals, clear ownership of tasks (RACI), the cycle of plan, execute, review and improve, and consensus decision-making.`,
  },
  {
    ...empty(3),
    // Draft from the CAD slides ("CPE102-Computer-Aided-Design.pdf").
    introduction: `Engineering drawing and computer-aided design: how to describe a 3D part on paper, then build it as a model on the computer.`,
    description: `The first half was technical drawing. An object is described by orthographic views — top, front and right side — laid out with third-angle projection (ISO method A) and drawn with the standard ISO line types, and the slides compared the drawing standards used in different countries.

The second half moved to Onshape, a CAD tool that runs in the browser and has free education accounts: sketching and building 3D parts, putting parts together in an assembly, and producing an engineering drawing from the model. The syllabus lists LibreCAD and Tinkercad for this week; the slides taught Onshape.

These skills come straight back in the First Project, where part of every team designs the laser-cut and 3D-printed parts of its robot.`,
  },
  {
    ...empty(4),
    // Draft from the embedded systems slides ("CPE102 Embedded System.pdf").
    introduction: `Hands-on electronics with the ESP32 board — from lighting an LED to sending a robot driving commands.`,
    description: `The lab began with basic electronics on a breadboard, and the safety motto of the week: no missing fingers, no electric shocks, get home alive. The first experiment powered an LED from 5 V and from 3.3 V, then asked for a resistor that halves its brightness. The slides traced how semiconductors become integrated circuits and embedded systems, and explained analog and digital signals and the protocols devices use to talk to each other, such as UART, I2C and SPI.

The experiments then built up step by step on the ESP32: digital versus analog output (one LED fully on beside LEDs at 75% and 50% duty cycle), a potentiometer that switches LEDs between solid, off and blinking, and serial commands that drive a robot forward, backward, left, right and to a stop. The final tasks asked for precise movement — drive 1.5 metres, turn 180 degrees on the spot, circle a point 0.2 metres away — which is where the physics and mathematics come in.

The class code library is installed into the Arduino IDE from a GitHub repository, and the same ESP32 board is the controller of the First Project robot.`,
  },
  {
    ...empty(5),
    // Draft from the AI & ML slides ("AI & ML.pdf").
    introduction: `An introduction to artificial intelligence and machine learning, and the basics of how a computer sees an image.`,
    description: `The session separated two ideas that are often mixed up: artificial intelligence, an algorithm that lets a machine think like a human, and machine learning, an algorithm that lets a machine learn from experience. A guessing game showed how learning from examples works — and why more data, and better-quality data, leads to better learning.

The hands-on part used Teachable Machine to train image-classification models that recognise different objects, then moved to the fundamentals of image processing with OpenCV in Colab: what a pixel is, the shape of an image, RGB, HSV and grayscale colour, turning an image black and white with a threshold, filtering out noise with a kernel, and finding the outline of a shape as a contour.

This is the groundwork for the First Project, where the robot is driven by gesture control: a camera and a machine-learning model turn body postures into commands.`,
  },
  {
    ...empty(6),
    // Draft from the syllabus only (no slides for this week) — add what your chatbot did.
    introduction: `Natural language processing: how computers work with human language, put into practice by building a simple chatbot.`,
    description: `This week's topic was natural language processing (NLP), the part of artificial intelligence that lets computers read, interpret and respond to human language — the idea behind the chatbots and voice assistants people use every day. The lab put it into practice by building a simple chatbot.`,
  },
  {
    ...empty(7),
    // Draft from the lab slides ("POP-168-2026 4 labs.pptx").
    introduction: `Programming a microcontroller in C/C++: four labs on the POP-168 board, from a blinking LED to an animated display.`,
    description: `A microcontroller is a very small computer built into everyday things such as phones, microwave ovens and cars. This week's labs programmed one, the POP-168 board, with the Arduino IDE: a program is called a sketch and is written in C/C++, with a setup() function that runs once and a loop() function that runs over and over, and it is uploaded with the board in bootloader mode.

Four labs built up the basics, each ending with a challenge. Lab 1 connected an LED active-low and active-high and made it blink to a set rhythm. Lab 2 drove a piezo speaker — a 261.626 Hz note means a period of about 3,822 microseconds — with the challenge of playing a short melody. Lab 3 read a light sensor (LDR), printed its values over serial and used them to control an LED. Lab 4 wrote text to a 16×2 serial LCD and animated it.

The last task was open: design a circuit of your own that combines everything from the four labs.`,
  },
  {
    ...empty(8),
    // Draft from "First Project Details" and its update — add how your robot did.
    introduction: `Competition day for the First Project: every team's gemstone colour-sorting robot, in three five-minute rounds.`,
    description: `This was the deadline for the First Project. Each robot had to sort a pile of gemstones into six colour areas within five minutes — either driven in manual mode by gesture control, where a camera and a machine-learning model turn the operators' body postures into commands, or running its own program in autonomous mode, where the score counts five times.

Before the competition, teams could practise on the field in 30-minute slots, one per day. On the day, each team had five minutes to set up, then three five-minute rounds — manual, autonomous and the team's choice — with three-minute breaks for tuning, one emergency retry per round while the clock kept running, and finally a ten-minute presentation with questions.

The project was marked out of 100: the mission score across all three rounds (30), the 2D, 3D and logic design (30), stability, control, use of time and troubleshooting (20), plan and teamwork (15), and a short reflection (5). The Viewbook draft was due the same week.`,
  },
  {
    ...empty(9),
    // Draft from the syllabus only.
    introduction: `Midterm week: the midterm exam, “The Three Challenges”, and new teams for the final project.`,
    description: `The syllabus names this week's midterm “The Three Challenges”. The week also marks the start of the second half of the course: teams for the final project were formed.

Unlike the First Project, where every team built the same robot, the final project is open. Groups of three to four students choose their own topic, and a TA is assigned to help each team finish it. The next class was on 29 October, with a new topic each week while the final projects ran alongside.`,
  },
  {
    ...empty(10),
    // Draft from "CPE102_BuildaGame_Unity_2026.pdf", "CPE102 Explo Installaton Guide Unity2026.pdf" and "Submission Guide for GameJam40.pdf".
    introduction: `A first game built step by step in Unity, and the start of CPE102 Game Jam #40: a two-player game about the course, made in pairs.`,
    description: `The session began with what a game is and what a game engine does: it handles graphics, physics, audio and scripting, so developers do not start from scratch. The class installed Unity Hub and the Unity editor (version 6000.0.85f1), created a Universal 3D project and met the main windows of the editor: the Scene view, the Hierarchy, the Inspector and the Project window.

A series of short tasks then built up the basics. The first ones made a cube with a material, a Rigidbody so it falls under gravity and a Collider, then an orange plane for it to land on. The slides explained prefabs, reusable blueprints for GameObjects, and C# scripts with a Start and an Update function. The later tasks used a first-person controller to collect coins, counted the score, and showed a win message on screen after ten coins. The last step exported the game with Build Profiles.

The assignment was Game Jam #40, with the theme “One Screen, Two Destinies”. In pairs, students build a Unity game that reminds players of CPE102 Engineering Exploration and lets at least two people play on the same screen. Games are submitted on itch.io, preferably as a WebGL version that plays in the browser (a PC version is also accepted), with a page showing the icon, screenshots, concept, mechanics and controls. Entries are judged on fun and gameplay, idea and creativity, and design. Third-party assets are allowed if they are credited and licensed for student use, and the TAs' starter project, ModTank 2, could be used if the battlefield map and the tanks or characters were new. The deadline was 12 November 2026 at 11:59 PM.`,
  },
  {
    ...empty(11),
    // Draft from "Cyber Security 2024 (ENG) cut.pdf".
    introduction: `A guest lecture on cyber security: what it means, the threats people in Thailand face, and the everyday habits that keep accounts safe.`,
    description: `This week's guest speaker was Rattasapa Meeprapai, a cyber security engineer at the Secretariat of the Cabinet. The talk started with how Thailand's Cybersecurity Act B.E. 2562 (2019) defines cyber security and cyber threats, and with the CIA triad: confidentiality, so information is not disclosed to the wrong people; integrity, so data stays accurate and complete; and availability, so information is there when it is needed.

The second part was about cyber threats: who they come from, the trends in Thailand as more of daily life moves online, and call centre scams that operate from overseas and pressure victims into transferring money to fake bank accounts. The slides sorted threats into four types: cybercrime (such as phishing), hacktivism, cyber terrorism and cyber warfare, with real cases such as the 2007 cyberattacks on Estonia and Stuxnet. They also showed why a Thai citizen ID number needs protecting: some government websites ask for nothing else.

The last part was cyber security awareness. It listed seven behaviours that lead to cyber risk: writing passwords on sticky notes, sharing a password, using a common password, never running a virus scan, leaving the screen unlocked, visiting risky websites and using pirated software. A good password is kept private, changed every six months, at least 12 characters long, and mixes capital and lowercase letters, numbers and special characters.`,
  },
  {
    ...empty(12),
    // Draft from the OS slides, the Ubuntu Server guide and the web server assignment.
    introduction: `What an operating system does — then installing one inside a virtual machine and turning it into a web server.`,
    description: `The session started with the job of an operating system: managing processes, memory, files and devices, and keeping the system secure. A virtual machine makes this concrete — a hypervisor such as VMware Workstation divides a computer's resources so that a guest operating system can run inside the host.

The lab put it into practice: install Ubuntu Server in a virtual machine, then set it up as a web server with the popular trio of Apache, PHP and MySQL.

The assignment, in groups of six, was to build a web application on that local server and write a report with screenshots of every step — installing the software, configuring the services, creating the database, testing HTML and PHP pages and building the application — including the problems met along the way.`,
  },
  {
    ...empty(13),
    // Draft from the progress presentation guides — add what your team presented.
    introduction: `Halfway through the final project: every team presented its progress in a 15-minute slot.`,
    description: `Each group had 15 minutes: a 10-minute presentation followed by 5 minutes of questions. The guide set out three parts for the slides — the project and the team (title, members and the assigned TA), the problem and the method (why it matters, related work, algorithms and tools), and the status and plan (milestones completed, obstacles, and the timeline to the end of the semester).

Presentations were scored equally on a clear project topic, interesting project details, the work plan and the presentation itself, and the guide's golden rule was that every member of the team speaks. It is the checkpoint before the final poster presentation in week 16.`,
  },
  {
    ...empty(14),
    // Only the name of this week is in the course materials — write the description yourself.
    introduction: `Game Day, run by all of the course's TAs.`,
  },
  {
    ...empty(15),
    // Upcoming (11 December 2026). Draft from "CPE102_Exam_rules.pdf" and the syllabus. Rewrite it after the week.
    introduction: `The final exam, held under the university's exam rules, and the deadline for the final version of this Viewbook.`,
    description: `The final exam is scheduled for 11 December 2026, from 8.30 to 12.20 for all sections, run by all of the professors and TAs, and is worth 20% of the grade.

The exam follows the university's exam rules. Students wear the university uniform and put their student ID card on the desk; without it they cannot enter. Phones and other electronic devices are not allowed, apart from any the exam itself uses and medical aids such as hearing aids, and a calculator must be the university-approved model, checked and stickered by the Student Registrar's Office, with one per student. Every page of the answer sheet carries the student's name, student ID, section and faculty. Students who arrive 15 to 30 minutes late must ask permission to enter, and after 60 minutes they lose the right to enter. No one may leave in the first 60 minutes, borrow or exchange anything, or take exam papers out of the room.

The same week is the deadline for the final Viewbook — this website — which is worth 15% of the grade and brings together our notes from every week of the semester.`,
  },
  {
    ...empty(16),
    // Upcoming (14 December 2026) — draft from the syllabus. Rewrite it after the week.
    introduction: `The last week: each team presents its final project as a poster and hands in the final report.`,
    description: `The semester ends with the final project poster presentations on 14 December 2026, in front of all of the professors and TAs, together with the final report.

The final project is worth 30% of the grade, split equally between the progress presentation in week 13, the final report and this presentation.`,
  },
];
