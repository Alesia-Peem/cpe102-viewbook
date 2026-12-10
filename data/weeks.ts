import type { WeekEntry } from "@/types/journal";

/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR 15-WEEK JOURNAL — edit this file to fill in each week.
 * ─────────────────────────────────────────────────────────────
 *  • Leave any field empty ("" or []) — the site shows a tidy placeholder.
 *  • title: your own headline for the week. Empty → the class topic is shown.
 *  • description: separate paragraphs with a blank line. The first photo opens the
 *    chapter. To put photos between paragraphs, add a line on its own such as
 *    [photo 4] or [photos 3, 11] — numbers as in the week's folder (01 = 1).
 *    Without any such line, photos are spread over the paragraphs in folder order.
 *    Photos not placed go in the photo row at the end of the week.
 *  • photos: paths inside /public, e.g. "/images/weeks/week-03/robot.jpg".
 *    Or simply save photos in public/images/weeks/week-03/ — if `photos` is
 *    empty, every photo in that folder is used (sorted by file name).
 *  • captions: one per photo, in the same order. Optional.
 *  • introduction: put *stars* around a few words to set them in orange.
 *  • A paragraph that starts with "> " is a big pull quote. Add a line that starts
 *    with "— " under it to say who said it.
 *  • sticker: two or three words for the round sticker at the top of the week.
 *  • A line on its own [disc] draws the DISC chart from the Week 2 slides.
 *    [disc D Gray D, I Orange D] also marks D and I in orange, each with its label.
 *  Course facts (topic, dates, instructor…) live in data/syllabus.ts.
 *
 *  VOICE: written as us, first-year CPE students — casual, a little slang, still
 *  clear. Facts come from the syllabus, the course slides, our own documents and
 *  the study guide "CPE102_Final_Exam_Paper.pdf". Anything about how we felt is
 *  ours to check and change.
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
    // Syllabus, the Week 1 clips and the viewbook video (study guide W1-01 to W1-06).
    sticker: "Vibe check",
    introduction: `Week 1 was the *vibe check*: what do engineers actually do, and what did we just sign up for?`,
    description: `CPE102 is a hands-on lab course, so the lectures live as videos in the course's Facebook group and the real action happens in the lab, room CPE 1114. Aj. Jumpol opened the course with no slides at all. The clips in the group did the explaining: an engineer starts with three questions — what is the problem, who has it, and why does it matter — and then works through seven steps: define the problem, do the research, develop a possible solution, design it, build a prototype, test it and evaluate.

[photos 6, 9]

Then the hard hats came out. Yes, actual hard hats, for a hands-on activity in class — the photos are the receipts. Less sitting and listening, more doing: that is pretty much the whole course in one picture.

[photos 3, 11]

> Less sitting and listening, more doing.

Two big assignments dropped this week. The first is the Viewbook — yes, this website — a group project that sums up every week so next year's freshies know what they are walking into. Aj. Nuttanart's video on it explained why it matters: engineers can have great ideas and still fail to communicate them. It also taught C.R.A.P. design (contrast, repetition, alignment, proximity), which is a funny name for something this useful.

[photos 8, 4]

The second is the First Project. Everyone was sorted into colour houses, six in each of the four sections, and every house would build a gemstone-sorting robot before the midterm.

[photo 2]`,
  },
  {
    ...empty(2),
    // Guest lecture slides ("CPE 102 - 2026 for Share.pdf") and study guide W2-01 to W2-04.
    sticker: "Soft skills",
    introduction: `Soft skills week, aka *the stuff AI can't do for you*.`,
    description: `Guest lecturer Tarntip Liuchalermvongs opened with a spicy question: will computer engineers still have jobs in 2030, when AI can already write code, design interfaces, build websites and debug programs? The room voted yes, no or not sure. The answer on the slides was the skills that stay human: creativity, leadership, communication, ethics, problem solving, critical thinking and teamwork.

Then came “The Lost Freshman Challenge”. It is the first day, class starts in ten minutes, and a freshy can't find the room. Each team had ten minutes to prepare and two minutes to pitch one slide: problem, solution, why. Plot twist — new information dropped mid-round. The student doesn't speak Thai, never checked the schedule, went to the wrong building, the timetable changed yesterday, the GPS is wrong and there is no internet. Does your solution still work? The lesson, straight from the slide: engineers don't solve the first problem they see, they solve the right one.

[photos 3, 4]

> Engineers don't solve the first problem they see, they solve the right one.
— from the Lost Freshman Challenge slides

The rest of the session was a framework in three parts. Think right: know why you are doing something and who owns what, with a RACI chart. Work right: SMART goals and a loop of plan, action, follow-up and improve. Work with people: DISC personality styles and the Can/Will matrix, so you know how to work with each teammate. Lowkey the most useful slides for every group project after this one.

DISC got the most airtime. It sorts people into four styles along two lines: do you focus on the task or on people, and are you active or reflective? D for Dominant says “Get it done!”, I for Influential says “Let's make it fun!”, S for Steady says “Let's do it together!” and C for Compliant says “Let's do it right!”.

[disc D Gray D, I Orange D]

Then it was our turn to teach it. Group Activity #3 gave every house 20 minutes to prepare and 5 to present. Groups 1 and 2 explained what DISC is, and groups 3 to 6 each took one type and showed how to vibe with it. The four of us (later Team D01) came from two of those houses: Gray, group 3, took D, and Orange, group 4, took I. Gray's slide went through how a D gets along with another D, an I, an S and a C. Then came the trick question: a team of seven Ds, seven Is, seven Ss or seven Cs, which one builds the best robot? None of them. The answer was the slide's own title: different people, better teams.

[photos 8, 9]`,
  },
  {
    ...empty(3),
    // CAD slides ("CPE102-Computer-Aided-Design.pdf") and study guide W3-01 to W3-14.
    sticker: "Draw it",
    introduction: `CAD week: drawing like an engineer on paper, then *building it in 3D* on the computer.`,
    description: `First, technical drawing, the old-school way. A 3D part becomes three orthographic views — top, front and right side — laid out with third-angle projection and drawn with the standard ISO line types, so anyone, anywhere can read it. Basically a universal language for parts.

[photos 7, 4]

Then Onshape, a CAD tool that runs in the browser with free education accounts. We sketched and extruded parts, gave them a material to get their mass, put parts together into an assembly with mates, and turned a model into a proper engineering drawing. The syllabus says LibreCAD and Tinkercad, but the class went with Onshape.

[photos 5, 3]

The week also introduced INNO-X, the maker space: its workshop rules, 3D printing settings, and a laser cutter that turned our designs into name tags. Small task, big W — the first thing from this course we could actually hold.

[photos 2, 6]

> Small task, big W — the first thing from this course we could actually hold.

All of it came straight back in the First Project, where every house designed laser-cut and 3D-printed parts for its robot.`,
  },
  {
    ...empty(4),
    // Embedded systems slides ("CPE102 Embedded System.pdf") and study guide W4.
    sticker: "It moves",
    introduction: `ESP32 week: from lighting one LED to *a robot that takes orders* over a serial cable.`,
    description: `The safety motto said it all: no missing fingers, no electric shocks, get home alive. The lab started on a breadboard — power an LED from 5 V and from 3.3 V, then pick a resistor that halves its brightness — while the slides went from semiconductors to integrated circuits to embedded systems, and covered analog and digital signals and how devices talk to each other over UART, I2C and SPI.

[photo 4]

> No missing fingers, no electric shocks, get home alive.
— the lab's safety motto

Then the ESP32 experiments levelled up step by step: digital versus analog output, with PWM running one LED fully on beside LEDs at 75% and 50% duty cycle; a potentiometer that switches LEDs between solid, off and blinking; a servo motor; and serial commands — F, B, L, R and S — that drive a robot forward, backward, left, right and to a stop.

[photos 2, 5]

The final challenges were where physics stopped being theory: drive exactly 1.5 metres, turn 180 degrees on the spot, and circle a point 0.2 metres away. The class library installs into the Arduino IDE from a GitHub repository, and this same ESP32 became the brain of the First Project robot.

[photos 3, 7]`,
  },
  {
    ...empty(5),
    // AI & ML slides ("AI & ML.pdf") and study guide W5.
    sticker: "AI 101",
    introduction: `AI week: what AI and machine learning really mean, and *how a computer sees colour*.`,
    description: `First, clearing up the buzzwords. AI is an algorithm that lets a machine think like a human; machine learning lets it learn from experience. They nest like circles — AI, then machine learning, then deep learning, with generative AI in the middle. The big difference from normal coding: in traditional programming you give data and rules and get answers, but in machine learning you give data and answers, and the computer finds the rules. More data, and better data, means better learning.

The no-code part was Teachable Machine: train an image classifier in the browser, show it some objects and watch it guess. Then image processing with OpenCV in Colab: what a pixel is, the shape of an image, RGB versus BGR (OpenCV reads colour backwards, fun fact), grayscale and HSV.

[photo 2]

> In machine learning you give data and answers, and the computer finds the rules.

The pipeline is the real takeaway: blur away the noise, use an HSV range and a threshold to make a black-and-white mask, clean it up with dilation and erosion, then find the contours to get each shape's area and centre. Those are exactly the tools a robot needs to tell gemstone colours apart, so this week was very First Project-coded.

[photo 3]`,
  },
  {
    ...empty(6),
    // Week 6 slides, summarised in the study guide W6-01 to W6-13.
    sticker: "No-code",
    introduction: `LLM week: how chatbots like ChatGPT actually work, then *building our own with no code*.`,
    description: `The speaker was P'Boat (Charunthon Limseelo), a CPE KMUTT alumnus who is now a research engineer at KBTG. The session started with a speedrun of AI history: artificial intelligence in 1956, machine learning in 1997, deep learning in 2017 and generative AI in 2021.

Then the part everyone uses but few people get. A language model turns text into tokens (numbers), predicts the next tokens and picks one from a probability distribution. “What is a tokenizer?” is six tokens — “tokenizer” gets split into “token” and “izer”. It all goes back to the Transformer, from the 2017 paper “Attention Is All You Need”.

Prompting got a glow-up too. Zero-shot, one-shot and few-shot prompts give the model no examples, one, or a few. A system prompt sets the rules and the role before the user says anything. And context engineering goes beyond one good prompt: it manages what the model knows across a whole conversation — memory, history and retrieved documents.

To connect it all, an API is like a waiter: you place the order (the prompt), the API carries it to the kitchen (the model) and brings the response back. The workshop used a Gemini API key and Langflow to build a chatbot by connecting blocks instead of writing code — or as the slide put it, “turn Hardcode to No-Code today”.

[photos 3, 4]

> Turn Hardcode to No-Code today.
— the workshop slide`,
  },
  {
    ...empty(7),
    // Lab slides ("POP-168-2026 4 labs.pptx") and study guide W7.
    sticker: "Happy coding",
    introduction: `“Happy Coding” week: four labs on the POP-168 board, from a blinking LED to *text scrolling across a screen*.`,
    description: `A microcontroller is a tiny computer hiding inside everyday things like phones, microwaves and cars. This week we programmed one, the POP-168, with the Arduino IDE. A program is called a sketch and is written in C/C++: setup() runs once, loop() runs forever, and the board has to be in bootloader mode to upload.

Four labs, each ending with a challenge. Lab 1: an LED wired active-low and active-high, blinking to a set rhythm. Lab 2: a piezo speaker — a 261.626 Hz note means a period of about 3,822 microseconds, because f = 1/T — with a short melody as the challenge. Lab 3: a light sensor (LDR) printing its values over serial and controlling an LED. Lab 4: a 16×2 serial LCD, ending with “KMUTT” moving across the screen.

The last task was open: design your own circuit that combines everything from the four labs.

> Bonus life skill unlocked: reading resistor colour codes.`,
  },
  {
    ...empty(8),
    // "First Project Details" and its update, study guide W8, and our team's presentation.
    sticker: "D-day",
    introduction: `First Project D-day: six houses, one arena, 54 gemstones and *five minutes on the clock*.`,
    description: `The brief came with actual lore. CPE is the Cosmopolitan Paradise Enclave, a city powered by rare earth mined under Wissawa Wattana, and the gemstones that come up with it need sorting. The job: get 54 stones, nine in each of six colours, from a pile in the middle of a 2.1 × 1.2 metre arena into their six colour areas within five minutes.

[photos 17, 15]

The robot had to fit on an A4 sheet: a two-wheel base with an ESP32 and two servo motors, plus our own laser-cut acrylic and 3D-printed parts. In manual mode it is driven by gesture control — a camera and a machine-learning model turn the operators' body poses into commands, and the operators only see the arena through a video feed. In autonomous mode it runs its own program. A correct gem scores 1 in manual and 5 in autonomous, and a wrong colour area costs 1.

[photos 6, 11]

Each house got 40 minutes: five to set up, three five-minute rounds (manual, autonomous, then the team's choice) with three-minute breaks for tuning, one emergency retry per round with the clock still running, and a ten-minute presentation with questions. Sections A and B competed on 1 October, C and D on 2 October.

[photos 20, 21]

> The operators only see the arena through a video feed.

The grade was out of 100: the mission score (30), the 2D, 3D and logic design (30), stability, control, use of time and troubleshooting (20), plan and teamwork (15) and a short reflection (5). The four of us came from two houses in section D: Orange D got an A and Gray D a B+. Orange D's robot changed a lot along the way: the first sketch turned into a servo-driven gripper with foam on its jaws.

[photo 22]`,
    // From Orange D's presentation (Downloads/CPE102/Week 8, the Canva PDF) and the results of 5 Oct.
    // Team D01 came from two houses, Orange D and Gray D (confirmed by the team, 10 Dec).
    activities: [
      "Orange D worked in three roles: CAD (Mo, Plu, Buta), Robot (Tai, Peem) and Coding (Bell, Khaotang)",
      "7–10 Sep: brainstormed ideas for the robot",
      "14–18 Sep: designed the parts in Onshape",
      "21–28 Sep: coded gesture control and the autonomous mode",
      "29 Sep – 1 Oct: tested on the field",
    ],
    challenges: [
      "The CAD model did not match the real parts, so we learned to check every measurement",
      "Printing at INNO-X took too long, so we planned before printing anything",
      "The servo overheated, so we made its job less demanding",
      "The HuskyLens camera was too hard to train, so we stopped using it",
    ],
    results: [
      "Changed our first design to a servo-driven gripper with EPE foam on the jaws and a tag on top",
      "Orange D got an A and Gray D got a B+",
    ],
    // Slides exported from the team's Canva design (20 pages, 1920 × 1080).
    deck: {
      title: "Our First Project presentation",
      note: "20 slides, made in Canva",
      slides: Array.from({ length: 20 }, (_, i) => `/images/weeks/week-08/deck/${String(i + 1).padStart(2, "0")}.jpg`),
    },
  },
  {
    ...empty(9),
    // Syllabus, the midterm photos and study guide W9-01 and W14-02.
    sticker: "Midterm",
    introduction: `Midterm week, but *make it robots*: “The Three Challenges”.`,
    description: `The midterm, run by Aj. Jumpol, was three robot courses set up on tables: a corridor with blue walls ending at a “GOAL!!!” sign, a race track with red and white edges from a START line to a chequered finish, and a maze with pink outer walls and blue walls inside.

[photos 2, 3]

It was also halftime. The second half of the course is the final project, and this time there is no common brief: groups of three to four choose their own topic, and each group gets a main TA, an optional second TA and a backup. Groups are named after their section — A01, B01 and so on — which is how we became D01, the team behind this website.

[photo 5]

> Groups are named after their section, which is how we became D01.

After the midterm, classes were back on 29 October, with a new topic every week while the final projects ran in the background.`,
  },
  {
    ...empty(10),
    // "CPE102_BuildaGame_Unity_2026.pdf", the Unity install guide, "Submission Guide for GameJam40.pdf"
    // and our itch.io page (lovecpe.itch.io/dont-be-late-to-cpe1114). Photos 06–11 are its cover and screenshots.
    sticker: "Game jam",
    introduction: `Game dev week: a first game in Unity, then the start of *CPE102 Game Jam #40*.`,
    description: `First, the basics: a game engine handles the graphics, physics, audio and scripting, so you don't start from zero. We installed Unity Hub and the Unity editor, made a Universal 3D project and met the main windows: the Scene view, the Hierarchy, the Inspector and the Project window. Pro tip from the slides: anything you change in Play Mode is not saved.

[photo 2]

Then a speedrun of small tasks: a cube with a material, a Rigidbody so it falls and a Collider so it lands on an orange plane; prefabs as reusable blueprints; C# scripts with Start and Update. The last tasks turned into a real mini-game — walk around in first person, collect coins, keep score and get a win message after ten — exported with Build Profiles.

Then the main quest: Game Jam #40, theme “One Screen, Two Destinies”. In pairs, make a Unity game that reminds players of CPE102 and lets at least two people play on one screen, then put it on itch.io, ideally as a WebGL build that plays in the browser, with an icon, screenshots and the controls. Judging: fun and gameplay, idea and creativity, and design. Deadline: 12 November, 11:59 PM.

[photos 3, 5]

Our entry: “Don't Be Late to CPE 1114”. It is 8:20 AM, CPE102 starts at 8:30, and you are still in the dorm. Two players share one keyboard and race across KMUTT to class, and the scoring is literally the course's attendance rules: before 8:30 is 10 points, late is 5 and two lates make one absence, after 8:45 you are absent, and three absences is an F. A phone ringing in class ends your run, so silence it before the door.

[photos 6, 7]

> A phone ringing in class ends your run, so silence it before the door.

On the way there are prank boxes to use on your friend (group chat spam, spilled coffee, a paper airplane), a surprise every week from week 2 on, like a pop quiz or a freshly mopped floor, and four maps around Bangmod campus: Dorm to Class, KFC Rush, Wissawa Wattana and Room Change!, where the class keeps moving and you have to find the notice board first. We built it in Unity 6 with Kenney's free 3D models and sounds, and it plays right in the browser.

[photos 8, 10]`,
    results: [
      "“Don't Be Late to CPE 1114”, submitted to CPE102 Game Jam #40 on itch.io and playable in the browser",
      "Two players on one keyboard: W A S D, Space and E for player 1; the arrow keys, Enter and / for player 2",
      "Four campus maps, three difficulty levels, six pranks and a surprise event every week",
    ],
    captions: [
      "",
      "",
      "",
      "",
      "",
      "Our game, “Don't Be Late to CPE 1114”",
      "The start of a race, one half of the screen for each player",
      "Class is in room 1108: find the door before 8:30",
      "On Easy, an arrow at your feet shows the way",
      "Room Change!: the room moves, so check a notice board",
      "The end of a week: one player late, one absent",
    ],
    link: {
      kicker: "Our game",
      title: "Don't Be Late to CPE 1114",
      text: "Two players, one keyboard, and ten minutes to get across campus to class. It plays in the browser.",
      href: "https://lovecpe.itch.io/dont-be-late-to-cpe1114",
      cta: "Play it on itch.io",
    },
  },
  {
    ...empty(11),
    // "Cyber Security 2024 (ENG) cut.pdf" and study guide W11.
    sticker: "Stay safe",
    introduction: `Cyber security week: the threats are real, and *the weakest link is usually us*.`,
    description: `The guest speaker was Rattasapa Meeprapai — P'Root — a cyber security engineer at the Secretariat of the Cabinet and a KMUTT computer engineering graduate. The talk started with how Thailand's Cybersecurity Act B.E. 2562 (2019) defines cyber security, and with the CIA triad: confidentiality (only the right people see the data), integrity (the data stays correct) and availability (it is there when you need it).

[photo 1]

Then the scary part: who attacks, and how. Call centre scams run from overseas and pressure people into moving money to fake accounts. Threats come in four flavours — cybercrime such as phishing, hacktivism, cyber terrorism and cyber warfare — with real cases like the 2007 attacks on Estonia and Stuxnet. And a Thai citizen ID number deserves way more protection than most people give it, because some government websites ask for nothing else.

[photo 2]

> A Thai citizen ID number deserves way more protection than most people give it.

[photo 3]

The last part was a check on our own habits. Seven behaviours lead to cyber risk: passwords on sticky notes, sharing a password, using a common one, never running a virus scan, leaving the screen unlocked, visiting risky websites and using pirated software. A good password is private, at least 12 characters, mixes capital and lowercase letters, numbers and symbols, and gets changed every six months.`,
    // Photos: 1 and 3 are slides from the lecture (cropped, contact details left out); 2 is our own
    // screenshot of hackthissite.org (browser bookmarks cropped out). The old photo 3, a slide
    // collage with gambling ads, was swapped for the "no risky site" crop on 10 Dec.
    captions: [
      "The speaker, Rattasapa Meeprapai, at the start of the talk",
      "HackThisSite, a free and legal place to practise ethical hacking",
      "Visiting risky websites, one of the seven behaviours that lead to cyber risk",
    ],
  },
  {
    ...empty(12),
    // Class part from the OS slides, the Ubuntu Server guide and the web server assignment.
    // Our part from our web server report (Google Doc "Building a web server", 13 Nov 2026). Photos are its screenshots.
    sticker: "Server up",
    introduction: `OS week: what an operating system really does, then turning a virtual machine into *our own web server*.`,
    description: `An operating system is the manager nobody thanks: it runs the processes, hands out memory, keeps track of files and devices, and keeps everything secure. A virtual machine makes it click — a hypervisor splits one computer's resources so a guest OS can run inside the host. A computer inside your computer.

The lab: install Ubuntu Server in a VM, then set it up as a web server with the classic stack of Linux, Apache, MySQL and PHP. The assignment was to build a web app on that local server and write a report with a screenshot of every step, problems included.

[photos 3, 4]

We went a little off-script: Kali Linux in VirtualBox on a Mac instead of Ubuntu on VMware, which meant MariaDB instead of MySQL and PHP 8.4 instead of the handout's 8.3. Plot twist — the hardest part was not the web stuff at all, it was the network. The finished app, Student Pets, reads students and their pets from the database, shows them in the browser and lets you add new ones through a form.

[photo 8]

> The hardest part was not the web stuff at all, it was the network.`,
    activities: [
      "Found the server's address with ip a and logged in over SSH from the Mac, so commands could be pasted instead of typed into the VM",
      "Became root with sudo su, installed Apache, MariaDB and PHP with apt, and started them with systemctl",
      "Checked the install with dpkg and php ‑v, then opened the Apache default page from the Mac",
      "Set Apache to serve index.php first, turned on the userdir and PHP modules, and allowed PHP in each user's public_html",
      "Tested PHP with a phpinfo() page",
      "Created our own database user, installed phpMyAdmin, and made a database, mydb, with a table of students: st_id, name, age and pets",
      "Wrote test.php, which connects to MariaDB, reads every row and shows it as an HTML table",
    ],
    learnings: [
      "How a NAT adapter and a host-only adapter differ, and why the host can only reach the VM through the second one",
      "How to track down IP and DNS problems with ip a, ping and nmcli",
      "How to read the Apache error log to find configuration mistakes",
      "That a prepared statement keeps form input out of the SQL, which protects the page from SQL injection",
      "That the same setup works on another Debian-based Linux once package names and versions are adjusted",
    ],
    challenges: [
      "SSH from the Mac hung, because the VM only had a NAT adapter. We created a host-only network in VirtualBox and attached it as a second adapter",
      "dhclient does not exist on newer Kali, so we brought the new adapter up with nmcli and set it to connect at boot",
      "After that, apt could not reach http.kali.org. Setting the DNS server to 8.8.8.8 and keeping NAT as the default route fixed it",
      "phpMyAdmin would not load because its settings were included twice. We removed the extra line and checked with apache2ctl configtest",
      "phpMyAdmin said “No privileges to create databases” until we logged in as our own user with full privileges",
      "test.php showed its code as plain text, because the <?php tag was missing, and then showed no rows until we added some data",
    ],
    results: [
      "A working web server on Kali Linux: Apache, MariaDB and PHP, reachable from the Mac",
      "Student Pets: the students in a table with alternating row colours, checkboxes with a Show selected button, a few stats, and an Add a student form that saves to the database",
    ],
    captions: [
      "Kali Linux running in VirtualBox",
      "Logging in to the server over SSH from the Mac",
      "dpkg listing Apache, PHP and MariaDB as installed",
      "phpinfo(): Apache running PHP 8.4",
      "phpMyAdmin connected to MariaDB",
      "The tables in the database mydb",
      "The students in the table, added by hand and with SQL",
      "Student Pets, the finished web app",
    ],
  },
  {
    ...empty(13),
    // Progress presentation guides, study guide W13-01 to W13-03, and our own deck
    // "ResearchPilot — Progress Presentation" (Canva, 20 Nov 2026).
    sticker: "Pitch day",
    introduction: `Progress check: 15 minutes to show where our final project, *ResearchPilot*, stands — and to prove it actually works.`,
    description: `The format: a 10-minute presentation plus 5 minutes of questions, with sections A and B on 19 November and C and D on 20 November, which was our day. Every lecturer and TA was invited to the question part, so the questions could get spicy.

Our project is ResearchPilot: an AI-assisted workspace that takes a student research team from first idea to final delivery, in one place. We opened with a pain point we know way too well — week 1 of a research project: a good idea, no advisor, and five apps open. Then the receipts: we asked 20 KMUTT students on 17 November, and 15 said finding an advisor was hard, 18 weren't sure which grants fit them, and 16 use three or more apps for one project.

[photos 2, 3]

> Week 1 of a student research project: a good idea, no advisor, and five apps open.
— our progress presentation

The fix is five modules in one workspace: Project & Team, Tasks, Documents & Research, AdvisorMatch, and Scholarships & Grants. A to D were already done; scholarships are Phase 3, after the MVP. Then the fun part — live demos on the real prototype. AdvisorMatch searches KMUTT advisors by topic and lets the AI draft the first message, and the Research Assistant picks papers from your project keywords and sums up the ones you choose.

[photos 4, 5]

Planning, no cap: 14 of 18 tasks done and nothing late. Each of us owned one area — Z (Arkkarawin) the database and core, Top (Chanavee) the AI features, Peem (Purinat) the tasks, Geetong (Sirapob) the accounts — and every change was reviewed before merging. We were honest about what went wrong too. The foundation started late because we built the riskiest part, the AI, first. Tasks were split by guesswork, so we built AI Task Split, which reads what each member says they are good at. And the free-tier AI has limits, so every call goes through Cloudflare AI Gateway, and the AI only drafts — a person confirms.

The rubric wanted clear pain points and a target audience, core functions already working, clear roles, and a detailed work plan, so the whole deck was built around those four. We ended with a question for the committee: which faculty should we pilot AdvisorMatch with first? Scores came out on 21 November, and the final project ends with a poster presentation on 14 December.`,
    activities: ["Presented ResearchPilot's progress as team D01 on 20 November", "Ran live demos of AdvisorMatch and the Research Assistant"],
    learnings: [
      "Back a pain point with real numbers — our survey of 20 students did a lot of the work",
      "Build the riskiest part first, then catch up on the rest together",
    ],
    results: ["14 of 18 tasks done by the presentation, with nothing late"],
    captions: [
      "Team D01 with the agenda: topic, highlights, planning, wrap-up",
      "",
      "The survey slide: 16 of 20 students use three or more apps for one project",
      "The five modules: A to D done, scholarships in Phase 3",
      "",
    ],
    deck: {
      title: "Our progress presentation",
      note: "20 slides, made in Canva",
      slides: Array.from({ length: 20 }, (_, i) => `/images/weeks/week-13/deck/${String(i + 1).padStart(2, "0")}.jpg`),
    },
  },
  {
    ...empty(14),
    // Game Day posts (study guide W14-01), the rules doc "Rule CPE102 Valorant", and what our group told us
    // (10 Dec: we played VALORANT and lost in the first round).
    sticker: "GG",
    introduction: `Game Day: a whole afternoon of games run by the TAs — and yes, *it counted for points*.`,
    description: `Game Day was Monday 23 November from 1 PM, worth 10 raw points: registering and showing up earned 7 to 10, registering and not showing up 6, and not registering 5. Everyone picked one game — VALORANT, Overwatch, RoV, Teamfight Tactics or Among Us, or offline games like UNO, poker and the card game Slave.

The VALORANT tournament ran in room 1115 on the 11th floor of Wissawa Wattana and was streamed live. Four teams of five, no subs: a best-of-one knockout first round, then a best-of-three final, with teams banning maps from a pool of seven until one was left.

[photo 2]

As for us, group D01 played VALORANT and went out in that best-of-one first round. One map, no second chance. It's okay though.

> We took the L and kept the lesson: teamwork is communication.`,
    activities: ["Played VALORANT on Game Day as group D01"],
    learnings: ["Teamwork is communication"],
    results: ["Lost our first-round VALORANT match — an L, but we learned from it"],
    captions: ["", "One of the matches: SBD beat PPL 13–11 on Abyss"],
  },
  {
    ...empty(15),
    // Upcoming (11 December 2026). Exam post of 6 Dec and "CPE102_Exam_rules.pdf" (study guide EX-01 to EX-05).
    // Tone after the A04 CPE101 viewbook the team sent as a reference ("Final week has come to the town!").
    sticker: "Final boss",
    introduction: `The *final boss*: one exam that covers everything we were taught, and everything we weren't.`,
    description: `Final week has come to town. The CPE102 final exam is on Friday 11 December, 9:00 to 12:00 (be there by 8:30), in SCL216, the Slope600 room in the Fundamental Science Laboratory Building (N7). It is worth 20% of the grade: 250 points, 190 base plus 60 bonus.

Then Aj. Jumpol dropped the only hint we got.

> It covers everything we teach and everything we don't teach.
— Aj. Jumpol

“Everything we teach” is already a lot. Fifteen weeks of it: the seven steps of engineering design, RACI and DISC, third-angle projection and Onshape, PWM on the ESP32, HSV masks and contours, tokens and the Transformer, setup() and loop() on the POP-168, a game in Unity, the CIA triad, and Apache and MariaDB on Kali Linux. Okay. We can study that.

“Everything we don't teach” is the scary part. You can't make flashcards for a lecture that never happened, and no one knows what is hiding in those 60 bonus points. Lowkey terrifying. So we went with the only plan that makes sense: print everything. Printed paper, printed slides and the textbook are all allowed in the room, so our bags are about to get very heavy.

[photo 1]

What is not allowed: anything electronic. Phones, laptops and smart watches stay off and away. The university's exam rules apply too: wear the uniform, put your student ID card on the desk, write your name, student ID, section and faculty on every page, and don't leave in the first 60 minutes. More than 15 minutes late means asking permission to enter; after 60 minutes, you are out.

The same week, the final Viewbook — this website — is due, worth 15% of the grade. So if you are reading this, at least one of the two bosses is down.`,
    captions: ["Printed slides, ready for the exam — printed paper is allowed"],
  },
];
