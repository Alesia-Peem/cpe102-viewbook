/**
 * WHAT EACH TOPIC IS — one short line under each item of "What the class covered".
 * Keyed by the topic's exact text in data/syllabus.ts. A topic without a line here shows alone.
 * These explain what a thing is; what happened in class stays in data/weeks.ts.
 */
export const coveredNotes: Record<string, string> = {
  // Week 1
  "What engineers do": "Find a real problem, then solve it in seven steps: define, research, develop, design, prototype, test and evaluate.",
  "Elements of engineering design and analysis": "Design is choosing how something should work; analysis is checking with numbers and tests that it really does.",
  "Course introduction and the Viewbook assignment": "The viewbook is this site: a week-by-week record of the course, written for next year's students.",
  "Forming teams for the First Project": "Teams were the colour houses, six or seven students each, who would build one robot together.",

  // Week 2
  "Setting SMART goals": "A goal that is Specific, Measurable, Achievable, Relevant and Time-bound, so everyone knows when it is done.",
  "A team project plan: goal, tasks, owner, timeline, risk and next step": "One page that says what the team wants, who does each part, by when, and what could go wrong.",
  "Consensus decision-making": "The team talks until everyone can accept the decision, instead of a simple majority vote.",
  "Following up: plan, execute, review, improve": "A loop: do the plan, check how it went, fix what didn't work, then go again.",
  "Adapting a plan when things change": "New information breaks the old plan, so you re-check the real problem and change course.",

  // Week 3
  "Orthographic views: top, front and right side": "A 3D part drawn as three flat views, each looking straight at one side.",
  "Third-angle projection (ISO method A)": "The rule for where each view goes on the sheet: the top view above the front, the right side to its right.",
  "ISO line types for technical drawings": "Each kind of line has one meaning: thick for visible edges, dashed for hidden ones, dash-dot for centre lines.",
  "National drawing standards compared": "Countries draw parts slightly differently, so a drawing says which standard it follows.",
  "3D modelling in Onshape": "Onshape is CAD that runs in the browser: sketch a shape, extrude it into a part, then put parts together.",

  // Week 4
  "Basic electronics": "Voltage, current and resistance, and the parts on a breadboard: LEDs, resistors and wires.",
  "Signals": "Digital is only on or off; analog can be any level in between. PWM fakes analog by switching on and off very fast.",
  "Integrating physics and mathematics": "Using formulas to get real results, like the resistor that halves an LED's brightness or how far a wheel turn moves the robot.",
  "Installing the class libraries in the Arduino IDE": "The Arduino IDE is the program that writes code and uploads it to the board; a library adds ready-made code for the class robot.",
  "Exploring robot behaviour": "Making the robot move with code: servos and motors, and commands like F, B, L, R and S sent over a cable.",

  // Week 5
  "What artificial intelligence is": "Algorithms that let a machine do things that seem to need human thinking.",
  "Introduction to machine learning": "Instead of writing the rules, you give the computer examples with answers and it finds the rules itself.",
  "Popular tools": "Ready-made tools to try AI without much code, like Teachable Machine in the browser and OpenCV in Google Colab.",
  "Real-world applications": "Where AI is already used every day, from face unlock to recommendations and self-checkout cameras.",
  "Fundamentals of image processing": "A photo is a grid of pixel numbers. Change colour space, blur and threshold them, and a program can find shapes and colours.",

  // Week 6
  "Natural language processing": "Teaching computers to read and write human language. Today's chatbots are large language models that predict the next word.",
  "Building a simple chatbot": "Connecting blocks in Langflow to a Gemini model through an API, so the bot answers without writing code.",

  // Week 7
  "Writing C/C++ sketches for the POP-168 board": "The POP-168 is a small learning board; a sketch is its program, with setup() run once and loop() run forever.",
  "Lab: connecting an LED, active-low and active-high": "Active-high lights the LED when the pin is 1; active-low lights it when the pin is 0, because it is wired the other way.",
  "Lab: music frequency output to a speaker": "Each note is a frequency. Switching the pin on and off that many times a second plays it, like 440 Hz for A.",
  "Lab: reading a light sensor (LDR)": "A light-dependent resistor changes resistance with light, so the board reads brightness as a number.",
  "Lab: showing values on an SLCD display": "A small serial LCD: the board sends it text over one wire to show readings on screen.",

  // Week 8
  "Three 5-minute rounds: manual, autonomous, and the team's choice": "Manual is driven by the operators, autonomous runs its own program, and the team picks the mode for the third round.",
  "Autonomous runs score five times the base score": "A correct gem is 1 point by hand and 5 on its own, so a robot that sorts by itself pays off.",
  "A 10-minute presentation and Q&A in room CPE 1114": "Each house explains its design, build and code, then answers the instructors' questions.",

  // Week 9
  "The Three Challenges": "The midterm: three robot courses on tables, a corridor, a race track and a maze.",
  "Forming teams for the final project": "Groups of three or four choose their own topic, named after their section, like D01.",

  // Week 10
  "What a game engine does: graphics, physics, audio and scripting": "Software that already handles drawing, movement, sound and code, so you only build the game itself.",
  "Installing Unity Hub and the Unity editor": "Unity Hub manages Unity versions and projects; the editor is where the game is built.",
  "The Unity editor: Scene view, Hierarchy, Inspector and Project window": "Where you place things, the list of what is in the scene, the settings of the selected thing, and all your files.",
  "GameObjects, components, Rigidbody and Collider, prefabs and C# scripts": "Everything in a scene is a GameObject; components give it physics, shape and behaviour, and a prefab is a reusable copy.",
  "Lab: a coin-collecting game with a score and a win message, exported with Build Profiles": "A first full game: move, collect coins, count the score, win, then build it to run outside Unity.",
  "Game Jam #40, theme “One Screen, Two Destinies”: build a game in pairs": "A game jam is a short contest to make a game on a set theme.",
  "The game must remind players of CPE102 and support two players on one screen": "The two rules every jam game had to follow.",
  "Submit a WebGL (preferred) or PC build on itch.io (deadline 12 November 2026)": "itch.io hosts indie games; a WebGL build plays straight in the browser.",

  // Week 11
  "Fundamentals of cyber security, as defined in Thailand's Cybersecurity Act B.E. 2562 (2019)": "Protecting computers, networks and data from attack, as Thai law defines it.",
  "The CIA triad: confidentiality, integrity and availability": "The three goals of security: only the right people see data, it stays correct, and it is there when needed.",
  "Cyber threats: who they come from, and trends in Thailand": "Who attacks, from scammers to organised groups, and the attacks that are rising in Thailand.",
  "Call centre scams and phishing": "Tricking people by phone or fake messages and websites into giving money, passwords or codes.",
  "Four types of cyber threat: cybercrime, hacktivism, cyber terrorism and cyber warfare": "Attacks for money, for a cause, to cause fear, and between countries.",
  "Why a Thai citizen ID number needs protecting": "The 13-digit number opens bank accounts and SIM cards, so a leaked one can be used to pretend to be you.",
  "Seven behaviours that lead to cyber risk, and how to make a good password": "Everyday habits that let attackers in, and how to make a password that is long, unique and hard to guess.",

  // Week 12
  "What an operating system does": "The software between the hardware and your apps: it runs programs and manages memory, files and devices.",
  "Host OS and guest OS": "The host is the system on the real computer; the guest runs inside a virtual machine on top of it.",
  "Installing Ubuntu Server in a virtual machine": "A virtual machine is a whole computer simulated in software, like VirtualBox. Our class used Kali Linux.",
  "Building a web server with Apache, PHP and MySQL": "Apache serves the pages, PHP builds them, and MySQL (MariaDB) stores the data.",
  "Assignment: a web application on your own local server, with a report": "A small web app on the server we set up ourselves, plus a report on how we built it.",

  // Week 13
  "15 minutes per group: a 10-minute presentation and 5 minutes of questions": "A progress check halfway through the final project.",
  "Scored on a clear topic, interesting details, the work plan and the presentation (25% each)": "Four equal parts, so the plan counts as much as the slides.",
  "Slides cover the project and team, the problem and method, and the status and plan": "What every group's slides had to include.",

  // Week 15
  "Exam rules: university uniform, and a student ID card on the desk": "The written final exam follows the university's exam rules.",
  "No phones or electronic devices; one university-approved calculator with the Registrar's sticker": "Only a calculator the university approved is allowed in.",
  "Name, student ID, section and faculty on every page of the answer sheet": "So no page gets lost or mixed up.",
  "Arriving 15 to 30 minutes late needs permission; after 60 minutes entry is refused": "Late arrival rules, so be early.",
  "No leaving in the first 60 minutes, no borrowing, and no exam papers taken out": "Everything stays in the room until the time is up.",
};
