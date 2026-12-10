/**
 * WHAT EACH TOPIC IS — shown under "What the class covered", keyed by the topic's exact text in
 * data/syllabus.ts. A topic missing here shows alone.
 *  • about: one line on what the topic is (always visible).
 *  • got:   what we took away from it. how: how it was done in class.
 *    Both open on a tap. They only repeat, point by point, what the week's story in data/weeks.ts says.
 */
export type CoveredNote = { about: string; got?: string[]; how?: string[] };

export const coveredNotes: Record<string, CoveredNote> = {
  // Week 1
  "What engineers do": {
    about: "Find a real problem, then solve it in seven steps: define, research, develop, design, prototype, test and evaluate.",
    got: ["Start with three questions: what is the problem, who has it, and why does it matter", "Less sitting and listening, more doing"],
    how: ["Video clips in the course's Facebook group did the explaining", "A hands-on activity in class, in actual hard hats"],
  },
  "Elements of engineering design and analysis": {
    about: "Design is choosing how something should work; analysis is checking with numbers and tests that it really does.",
    got: ["Test and evaluate are steps of their own, not an afterthought"],
    how: ["The seven steps, from the Week 1 clips"],
  },
  "Course introduction and the Viewbook assignment": {
    about: "The viewbook is this site: a week-by-week record of the course, written for next year's students.",
    got: ["Engineers can have great ideas and still fail to communicate them", "C.R.A.P. design: contrast, repetition, alignment, proximity"],
    how: ["Aj. Nuttanart's video on why the viewbook matters"],
  },
  "Forming teams for the First Project": {
    about: "Teams were colour houses, six in each section, and every house would build one robot before the midterm.",
    how: ["Everyone was sorted into houses; the four of us came from Orange D and Gray D"],
  },

  // Week 2
  "Setting SMART goals": {
    about: "A goal that is Specific, Measurable, Achievable, Relevant and Time-bound, so everyone knows when it is done.",
    got: ["Work right: SMART goals plus a loop of plan, action, follow-up and improve"],
    how: ["Guest lecture by Tarntip Liuchalermvongs"],
  },
  "A team project plan: goal, tasks, owner, timeline, risk and next step": {
    about: "One page that says what the team wants, who does each part, by when, and what could go wrong.",
    got: ["Think right: know why you are doing something, and who owns what, with a RACI chart"],
    how: ["Part of the think right, work right, work with people framework"],
  },
  "Consensus decision-making": {
    about: "The team talks until everyone can accept the decision, instead of a simple majority vote.",
    got: ["DISC styles and the Can/Will matrix, to know how to work with each teammate", "Different people, better teams"],
    how: ["Group Activity #3: each house taught one DISC type in 5 minutes. Gray took D, Orange took I"],
  },
  "Following up: plan, execute, review, improve": {
    about: "A loop: do the plan, check how it went, fix what didn't work, then go again.",
    got: ["Lowkey the most useful slides for every group project after this one"],
  },
  "Adapting a plan when things change": {
    about: "New information breaks the old plan, so you re-check the real problem and change course.",
    got: ["Engineers don't solve the first problem they see, they solve the right one"],
    how: ["The Lost Freshman Challenge: 10 minutes to prepare, a 2-minute pitch, and new information dropped mid-round"],
  },

  // Week 3
  "Orthographic views: top, front and right side": {
    about: "A 3D part drawn as three flat views, each looking straight at one side.",
    got: ["A universal language for parts: anyone, anywhere can read it"],
    how: ["Technical drawing on paper first, before any software"],
  },
  "Third-angle projection (ISO method A)": {
    about: "The rule for where each view goes on the sheet: the top view above the front, the right side to its right.",
  },
  "ISO line types for technical drawings": {
    about: "Each kind of line has one meaning: thick for visible edges, dashed for hidden ones, dash-dot for centre lines.",
  },
  "National drawing standards compared": {
    about: "Countries draw parts slightly differently, so a drawing says which standard it follows.",
  },
  "3D modelling in Onshape": {
    about: "Onshape is CAD that runs in the browser: sketch a shape, extrude it into a part, then put parts together.",
    got: ["Parts with a material to get their mass, assemblies with mates, and a proper engineering drawing", "The first thing from the course we could actually hold: a laser-cut name tag"],
    how: ["Free education accounts in the browser (the syllabus said LibreCAD and Tinkercad)", "INNO-X, the maker space: workshop rules, 3D printing and the laser cutter"],
  },

  // Week 4
  "Basic electronics": {
    about: "Voltage, current and resistance, and the parts on a breadboard: LEDs, resistors and wires.",
    got: ["The safety motto: no missing fingers, no electric shocks, get home alive", "From semiconductors to integrated circuits to embedded systems"],
    how: ["An LED on a breadboard, powered from 5 V and from 3.3 V"],
  },
  "Signals": {
    about: "Digital is only on or off; analog can be any level in between. PWM fakes analog by switching on and off very fast.",
    got: ["How devices talk to each other over UART, I2C and SPI"],
    how: ["One LED fully on beside LEDs at 75% and 50% duty cycle", "A potentiometer switching LEDs between solid, off and blinking"],
  },
  "Integrating physics and mathematics": {
    about: "Using formulas to get real results, like the resistor that halves an LED's brightness or how far a wheel turn moves the robot.",
    how: ["Pick a resistor that halves an LED's brightness", "Challenges: drive exactly 1.5 m, turn 180° on the spot, circle a point 0.2 m away"],
  },
  "Installing the class libraries in the Arduino IDE": {
    about: "The Arduino IDE is the program that writes code and uploads it to the board; a library adds ready-made code for the class robot.",
    how: ["The class library installs from a GitHub repository"],
  },
  "Exploring robot behaviour": {
    about: "Making the robot move with code: servos and motors, and commands sent over a cable.",
    got: ["This same ESP32 became the brain of the First Project robot"],
    how: ["Serial commands F, B, L, R and S drive it forward, back, left, right and stop"],
  },

  // Week 5
  "What artificial intelligence is": {
    about: "Algorithms that let a machine do things that seem to need human thinking.",
    got: ["They nest like circles: AI, then machine learning, then deep learning, with generative AI inside"],
  },
  "Introduction to machine learning": {
    about: "Instead of writing the rules, you give the computer examples with answers and it finds the rules itself.",
    got: ["More data, and better data, means better learning"],
  },
  "Popular tools": {
    about: "Ready-made tools to try AI without much code, like Teachable Machine in the browser and OpenCV in Google Colab.",
    how: ["Trained an image classifier in Teachable Machine and watched it guess objects"],
  },
  "Real-world applications": {
    about: "Where AI is already used every day, from face unlock to recommendations and self-checkout cameras.",
  },
  "Fundamentals of image processing": {
    about: "A photo is a grid of pixel numbers. Change colour space, blur and threshold them, and a program can find shapes and colours.",
    got: ["OpenCV reads colour backwards: BGR, not RGB", "Exactly the tools a robot needs to tell gemstone colours apart"],
    how: ["Blur, an HSV range and threshold for a mask, dilation and erosion, then contours for each shape's area and centre"],
  },

  // Week 6
  "Natural language processing": {
    about: "Teaching computers to read and write human language. Today's chatbots are large language models that predict the next word.",
    got: ["Text becomes tokens, and the model picks the next token from a probability distribution", "Zero-, one- and few-shot prompts, system prompts, and context engineering"],
    how: ["Talk by P'Boat, a CPE KMUTT alumnus and research engineer at KBTG"],
  },
  "Building a simple chatbot": {
    about: "Connecting blocks in Langflow to a Gemini model through an API, so the bot answers without writing code.",
    got: ["An API is like a waiter: it carries the order (prompt) to the kitchen (model) and brings the response back"],
    how: ["A Gemini API key and Langflow: “turn Hardcode to No-Code today”"],
  },

  // Week 7
  "Writing C/C++ sketches for the POP-168 board": {
    about: "The POP-168 is a small learning board; a sketch is its program, with setup() run once and loop() run forever.",
    got: ["A microcontroller is a tiny computer inside phones, microwaves and cars", "Bonus life skill: reading resistor colour codes"],
    how: ["The Arduino IDE, with the board in bootloader mode to upload", "Last task: our own circuit combining all four labs"],
  },
  "Lab: connecting an LED, active-low and active-high": {
    about: "Active-high lights the LED when the pin is 1; active-low lights it when the pin is 0, because it is wired the other way.",
    how: ["Challenge: blink to a set rhythm"],
  },
  "Lab: music frequency output to a speaker": {
    about: "Each note is a frequency. Switching the pin on and off that many times a second plays it.",
    got: ["f = 1/T: a 261.626 Hz note means a period of about 3,822 microseconds"],
    how: ["A piezo speaker, with a short melody as the challenge"],
  },
  "Lab: reading a light sensor (LDR)": {
    about: "A light-dependent resistor changes resistance with light, so the board reads brightness as a number.",
    how: ["Print its values over serial, then use them to control an LED"],
  },
  "Lab: showing values on an SLCD display": {
    about: "A small serial LCD: the board sends it text over one wire to show readings on screen.",
    how: ["A 16×2 serial LCD, ending with “KMUTT” moving across the screen"],
  },

  // Week 8
  "Three 5-minute rounds: manual, autonomous, and the team's choice": {
    about: "Manual is driven by the operators, autonomous runs its own program, and the team picks the mode for the third round.",
    got: ["In manual, a camera and a machine-learning model turn the operators' body poses into commands"],
    how: ["Each house got 40 minutes: five to set up, three rounds, and breaks for tuning"],
  },
  "Autonomous runs score five times the base score": {
    about: "A correct gem is 1 point by hand and 5 on its own, so a robot that sorts by itself pays off.",
    got: ["A wrong colour area costs a point"],
  },
  "A 10-minute presentation and Q&A in room CPE 1114": {
    about: "Each house explains its design, build and code, then answers questions.",
    how: ["Orange D's 20-slide deck is in the Week 8 chapter"],
  },

  // Week 9
  "The Three Challenges": {
    about: "The midterm: three robot courses on tables, a corridor, a race track and a maze.",
  },
  "Forming teams for the final project": {
    about: "Groups of three or four choose their own topic, named after their section, like D01.",
    how: ["Each group gets a main TA, an optional second TA and a backup"],
  },

  // Week 10
  "What a game engine does: graphics, physics, audio and scripting": {
    about: "Software that already handles drawing, movement, sound and code, so you don't start from zero.",
  },
  "Installing Unity Hub and the Unity editor": {
    about: "Unity Hub manages Unity versions and projects; the editor is where the game is built.",
    how: ["A Universal 3D project"],
  },
  "The Unity editor: Scene view, Hierarchy, Inspector and Project window": {
    about: "Where you place things, the list of what is in the scene, the settings of the selected thing, and all your files.",
    got: ["Anything you change in Play Mode is not saved"],
  },
  "GameObjects, components, Rigidbody and Collider, prefabs and C# scripts": {
    about: "Everything in a scene is a GameObject; components give it physics, shape and behaviour, and a prefab is a reusable copy.",
    how: ["A cube with a Rigidbody falls, and a Collider makes it land on a plane", "C# scripts with Start and Update"],
  },
  "Lab: a coin-collecting game with a score and a win message, exported with Build Profiles": {
    about: "A first full game: walk in first person, collect coins, keep score, win after ten, then build it to run outside Unity.",
  },
  "Game Jam #40, theme “One Screen, Two Destinies”: build a game in pairs": {
    about: "A game jam is a short contest to make a game on a set theme.",
    got: ["Judged on fun and gameplay, idea and creativity, and design"],
    how: ["Our entry: “Don't Be Late to CPE 1114”, scored with the course's real attendance rules"],
  },
  "The game must remind players of CPE102 and support two players on one screen": {
    about: "The two rules every jam game had to follow.",
    how: ["Ours: two players on one keyboard racing across KMUTT to class"],
  },
  "Submit a WebGL (preferred) or PC build on itch.io (deadline 12 November 2026)": {
    about: "itch.io hosts indie games; a WebGL build plays straight in the browser.",
    how: ["With an icon, screenshots and the controls on the page. Ours is linked in the Week 10 chapter"],
  },

  // Week 11
  "Fundamentals of cyber security, as defined in Thailand's Cybersecurity Act B.E. 2562 (2019)": {
    about: "Protecting computers, networks and data from attack, as Thai law defines it.",
    how: ["Talk by P'Root, a cyber security engineer at the Secretariat of the Cabinet"],
  },
  "The CIA triad: confidentiality, integrity and availability": {
    about: "The three goals of security: only the right people see data, it stays correct, and it is there when needed.",
  },
  "Cyber threats: who they come from, and trends in Thailand": {
    about: "Who attacks, from scammers to organised groups, and the attacks that are rising in Thailand.",
    got: ["Real cases like the 2007 attacks on Estonia, and Stuxnet"],
  },
  "Call centre scams and phishing": {
    about: "Tricking people by phone or fake messages and websites into giving money, passwords or codes.",
    got: ["Scams run from overseas and pressure people into moving money to fake accounts"],
  },
  "Four types of cyber threat: cybercrime, hacktivism, cyber terrorism and cyber warfare": {
    about: "Attacks for money, for a cause, to cause fear, and between countries.",
  },
  "Why a Thai citizen ID number needs protecting": {
    about: "The 13-digit number opens a lot of doors, so a leaked one can be used to pretend to be you.",
    got: ["Some government websites ask for nothing else"],
  },
  "Seven behaviours that lead to cyber risk, and how to make a good password": {
    about: "Everyday habits that let attackers in, and how to make a password that is hard to guess.",
    got: ["The seven: sticky-note passwords, shared or common passwords, no virus scans, unlocked screens, risky sites, pirated software", "A good password: private, 12+ characters, mixed case, numbers and symbols, changed every six months"],
  },

  // Week 12
  "What an operating system does": {
    about: "The software between the hardware and your apps: it runs programs and manages memory, files and devices.",
  },
  "Host OS and guest OS": {
    about: "The host is the system on the real computer; the guest runs inside a virtual machine on top of it.",
    got: ["A hypervisor splits one computer's resources: a computer inside your computer"],
  },
  "Installing Ubuntu Server in a virtual machine": {
    about: "A virtual machine is a whole computer simulated in software.",
    how: ["We went off-script: Kali Linux in VirtualBox on a Mac instead of Ubuntu on VMware"],
  },
  "Building a web server with Apache, PHP and MySQL": {
    about: "Apache serves the pages, PHP builds them, and MySQL stores the data.",
    got: ["The hardest part was not the web stuff at all, it was the network"],
    how: ["MariaDB instead of MySQL, and PHP 8.4 instead of 8.3"],
  },
  "Assignment: a web application on your own local server, with a report": {
    about: "A small web app on the server we set up ourselves, plus a report with a screenshot of every step, problems included.",
    how: ["Ours, Student Pets, reads students and their pets from the database and adds new ones through a form"],
  },

  // Week 13
  "15 minutes per group: a 10-minute presentation and 5 minutes of questions": {
    about: "A progress check on the final project, with every lecturer and TA invited to ask questions.",
    how: ["Sections C and D presented on 20 November, our day"],
  },
  "Scored on a clear topic, interesting details, the work plan and the presentation (25% each)": {
    about: "Four equal parts, so the plan counts as much as the slides.",
    how: ["Our whole deck was built around the rubric"],
  },
  "Slides cover the project and team, the problem and method, and the status and plan": {
    about: "What every group's slides had to include.",
    how: ["Ours: a survey of 20 KMUTT students, live demos, and 14 of 18 tasks done"],
  },

  // Week 15
  "Exam rules: university uniform, and a student ID card on the desk": { about: "The written final exam follows the university's exam rules." },
  "No phones or electronic devices; one university-approved calculator with the Registrar's sticker": { about: "Only a calculator the university approved is allowed in." },
  "Name, student ID, section and faculty on every page of the answer sheet": { about: "So no page gets lost or mixed up." },
  "Arriving 15 to 30 minutes late needs permission; after 60 minutes entry is refused": { about: "Late arrival rules, so be early." },
  "No leaving in the first 60 minutes, no borrowing, and no exam papers taken out": { about: "Everything stays in the room until the time is up." },
};
