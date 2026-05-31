/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ActivityBlock, PhishingEmail, ProjectItem, QuizQuestion } from "./types";

export const ACTIVITY_BLOCKS: ActivityBlock[] = [
  {
    id: "content",
    title: "Digital Content Creators",
    tagline: "Unleashing multi-media storytelling & custom graphics to capture minds in the digital space.",
    colorTheme: "pink",
    iconName: "Video",
    activities: [
      {
        id: "c1",
        title: "Video Production & Editing",
        desc: "Cutting YouTube Shorts, Reels, and educational vlogs. Master keyframing, jump-cuts, and audio layouts.",
        iconName: "Clapperboard",
        badge: "Vlog Pro",
        difficulty: "Intermediate"
      },
      {
        id: "c2",
        title: "UI/UX & Poster Design",
        desc: "Designing high-fidelity landing pages and modern graphic posters using safe vector principles.",
        iconName: "Sparkles",
        badge: "Vector Wizard",
        difficulty: "Beginner"
      },
      {
        id: "c3",
        title: "Digital Narrative & Podcasting",
        desc: "Scripting visual stories and editing high-quality digital podcasts for the PM Shri community.",
        iconName: "Mic",
        badge: "Sound Boss",
        difficulty: "Beginner"
      },
      {
        id: "c4",
        title: "Meme Crafting & Marketing",
        desc: "Engaging peers through witty, informative technology awareness memes that go viral on notice boards.",
        iconName: "Megaphone",
        badge: "Meme Architect",
        difficulty: "Beginner"
      }
    ]
  },
  {
    id: "cyber",
    title: "Cyber Sentinels",
    tagline: "Defending the school's perimeter, vetting emails, and conducting high-fidelity network auditing.",
    colorTheme: "cyan",
    iconName: "ShieldAlert",
    activities: [
      {
        id: "s1",
        title: "Phishing Campaign Auditing",
        desc: "Analyzing visual anomalies in headers, links, and fake domains of phishing simulators.",
        iconName: "MailWarning",
        badge: "Email Guard",
        difficulty: "Intermediate"
      },
      {
        id: "s2",
        title: "Password Strength Testing & Cracking",
        desc: "Evaluating strength matrices using brute-force calculators and recommending secure complex passphrases.",
        iconName: "Lock",
        badge: "Keymaster",
        difficulty: "Beginner"
      },
      {
        id: "s3",
        title: "Cryptography & Cipher Solvers",
        desc: "Encoding and decoding secure messages with Caesar Shifts, Vigenère squares, and basic RSA concepts.",
        iconName: "KeyRound",
        badge: "Cipher Sentinel",
        difficulty: "Advanced"
      },
      {
        id: "s4",
        title: "Safe Digital Citizenship Rules",
        desc: "Guiding the school online via workshops on cyberbullying prevention, copyright laws, and privacy settings.",
        iconName: "Users",
        badge: "Netizen Coach",
        difficulty: "Beginner"
      }
    ]
  },
  {
    id: "data",
    title: "Data Miners",
    tagline: "Parsing school data, exploring statistical distributions, and visualizing complexity through elegant boards.",
    colorTheme: "emerald",
    iconName: "Database",
    activities: [
      {
        id: "d1",
        title: "Advanced Excel Sheets & Pivot Tables",
        desc: "Consolidating dynamic databases, designing nested formulas, and aggregating attendance matrices in real-time.",
        iconName: "FileSpreadsheet",
        badge: "Excel Master",
        difficulty: "Intermediate"
      },
      {
        id: "d2",
        title: "Algorithm Visualizers",
        desc: "Tracing comparisons, merges, and swaps of classic sorting protocols (Bubble, Selection, Quick Sort).",
        iconName: "BarChart3",
        badge: "Algo Explorer",
        difficulty: "Advanced"
      },
      {
        id: "d3",
        title: "School Stats & Database Querying",
        desc: "Formulating simple SQL logic strings (SELECT, WHERE, JOIN) on custom student libraries.",
        iconName: "Table2",
        badge: "SQL Knight",
        difficulty: "Intermediate"
      },
      {
        id: "d4",
        title: "Automated Data Cleaning",
        desc: "Filtering null anomalies, handling duplicates, and restructuring string datasets in safe formats.",
        iconName: "Briefcase",
        badge: "Data Analyst",
        difficulty: "Intermediate"
      }
    ]
  },
  {
    id: "hardware",
    title: "Hardware Hackers",
    tagline: "Soldering, configuring microcontrollers, wire mapping, and deploying automated physical IoT nodes.",
    colorTheme: "orange",
    iconName: "Cpu",
    activities: [
      {
        id: "h1",
        title: "Arduino & ESP32 Microcontrollers",
        desc: "Coding firmware in C++ blocks to pulse LEDs, query DHT11 sensors, and read local analog levels.",
        iconName: "Radio",
        badge: "Firmware Hacker",
        difficulty: "Intermediate"
      },
      {
        id: "h2",
        title: "Sensors & Actuator Integration",
        desc: "Assembling sonar visual alerts, infrared security lines, and small gear servo motors.",
        iconName: "Lightbulb",
        badge: "Circuit Specialist",
        difficulty: "Beginner"
      },
      {
        id: "h3",
        title: "Smart Classroom Automated Climate Node",
        desc: "Building a self-contained temperature sensor that triggers fans and alarms based on trigger thresholds.",
        iconName: "FlameKindling",
        badge: "IoT Architect",
        difficulty: "Advanced"
      },
      {
        id: "h4",
        title: "Hardware Maintenance & Assembly",
        desc: "Diagnosing motherboards, stripping cables, crimping CAT6 RJ45 headers, and configuring dual-band routers.",
        iconName: "Wrench",
        badge: "SysAdmin Junior",
        difficulty: "Intermediate"
      }
    ]
  },
  {
    id: "logic",
    title: "Logic Architects",
    tagline: "Coding backend search algorithms, assembling boolean logic gates, and training small model parameters.",
    colorTheme: "purple",
    iconName: "Binary",
    activities: [
      {
        id: "l1",
        title: "Python Foundation & Algorithms",
        desc: "Deploying reusable recursion, string parsing, list comprehensions, and data formatting scripts.",
        iconName: "Terminal",
        badge: "Python Knight",
        difficulty: "Intermediate"
      },
      {
        id: "l2",
        title: "Boolean Algebra & Gates",
        desc: "Cascading digital switches (AND, OR, NOT, XOR) and checking truth patterns from inputs to output lines.",
        iconName: "ToggleLeft",
        badge: "Gatekeeper",
        difficulty: "Beginner"
      },
      {
        id: "l3",
        title: "AI & Model Prompt Tuning Labs",
        desc: "Formulating crisp system parameters, parsing outputs, and understanding temperature limits in LLMs.",
        iconName: "HelpCircle",
        badge: "Prompt Engineer",
        difficulty: "Intermediate"
      },
      {
        id: "l4",
        title: "Discrete Game Math & Game Design",
        desc: "Designing pathfinders and coordinate matrices for 2D Python pygame assets and arcade models.",
        iconName: "Gamepad2",
        badge: "Game Architect",
        difficulty: "Advanced"
      }
    ]
  }
];

export const PHISHING_EMAILS: PhishingEmail[] = [
  {
    id: "p1",
    sender: "PM Shri Vidyalaya Principal Admin",
    senderEmail: "principal@vidyalaya-admin-portal-login-secure.xyz",
    subject: "⚠️ CRITICAL ALERT: Immediate Grade Re-Verification Required within 2 Hours",
    body: "Dear Student,\n\nWe have detected a grading database calculation anomaly in your terminal scores. To prevent critical failure marks from appearing on your official report cards, you must verify your student portal ID and active password immediately.\n\nPlease follow this link to verify now:\nhttp://vidyalaya-grades-secure-login.com/re-authenticate-student-id\n\nFailing to do so by 5 PM results in automated marks suspension.\n\nBest Regards,\nAdministrative Support Division",
    isPhishing: true,
    explanation: "This email exhibits classic phishing indicators: extreme urgency (2 hours limit), suspicious non-official domain (.xyz) for the sender, and pointing to a foreign insecure HTTP URL (com) rather than our school's standard .edu.in portal.",
    clues: ["Urgency Alert", "Suspicious sender domain (.xyz)", "Insecure HTTP destination link"]
  },
  {
    id: "p2",
    sender: "National Science Olympiad",
    senderEmail: "info@scienceolympiad.org.in",
    subject: "Final Confirmation of Registration - PM Shri Club Students",
    body: "Dear Coordinator,\n\nThis is a notification confirming the registration of seven students from PM Shri Vidyalaya Cyber Club for the upcoming National Science Olympiad.\n\nNo passport details or credentials are required. You can review the schedule details on our verified portal at https://scienceolympiad.org.in/schedules-2026. This portal contains guidelines of national safety compliance.\n\nRegards,\nOlympiad Office Helpdesk",
    isPhishing: false,
    explanation: "This email is legitimate. The sender domain matches the registered government and non-profit standard domain. No credential harvesting, password demands, or threats are present. All referenced links are HTTPS and go to the official Olympiad domain.",
    clues: ["Official .org.in domain", "No immediate threat or credential demands", "Safe HTTPS links"]
  },
  {
    id: "p3",
    sender: "Vidyalaya Cyber Lab System",
    senderEmail: "it-support@pmshrividyalaya.edu.in",
    subject: "Cyber Lab Account Creation Complete",
    body: "Hi Hacker,\n\nYour sandbox user ID has been successfully generated. Log into the local server console during practical slots using your assigned random key card. Remember to update your initial password on first sign-on.\n\nNever share your password keys with other club cadets.",
    isPhishing: false,
    explanation: "This is a clean, genuine internal notice. The sender email ends securely in the school's official domain (.edu.in). No outer public links or suspicious urgency spikes are presented.",
    clues: ["Official edu.in domain", "Direct instructions for local setup", "No external unverified URLs"]
  },
  {
    id: "p4",
    sender: "Google Account Alerts Sec Team",
    senderEmail: "no-reply@accounts-security-alerts-gmail-alert-service.net",
    subject: "🛡️ Suspicious login attempt from New Delhi, IN detected",
    body: "Someone recently tried to log into your school Google Workspace account from a new terminal in New Delhi, IN.\n\nIf this wasn't you, stop the login and protect your account immediately by retrieving your one-time backup recovery files:\n\n👉 http://google-account-recovery-emergency-service.net/download-alert\n\nIf you don't secure it now, access might lock permanently.",
    isPhishing: true,
    explanation: "This is a dangerous spoof of a brand safety alert. Google security alerts always come from 'google.com' domains, never from a third-party '.net' domain names like 'accounts-security-alerts...net'. Also, they would never urge you to click an insecure http file download link.",
    clues: ["Spoofed .net domain", "Urges immediate executable download", "Insecure HTTP hyperlink"]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "What does HTTPS look like in a browser address bar, and why is it important?",
    options: [
      "It shows 'http://' and means speed is unlocked.",
      "It displays a green underline indicating the text is translated.",
      "It starts with 'https://' alongside a lock icon, proving data between you and the server is encrypted.",
      "It displays a flashing caution sign showing that the network is highly volatile."
    ],
    correctAnswer: 2,
    explanation: "HTTPS (Hypertext Transfer Protocol Secure) encrypts all communication between your browser and the website, preventing cyber snoops on public Wi-Fi from reading your keystrokes or passwords."
  },
  {
    id: 2,
    question: "You get a WhatsApp message stating: 'Click here to receive free cyber-gaming laptops in partnership with the Education Board! Only 5 left!'. What is your secure response?",
    options: [
      "Click immediately, submit parent's credit card to pay the delivery tax.",
      "Ignore, block, and report the message because official allocations don't run on randomized chat links or demand money.",
      "Forward to 10 active school groups so everyone gets registered.",
      "Download any attached .apk app file onto an Android phone to fast-track enrollment."
    ],
    correctAnswer: 1,
    explanation: "Scammers use lucrative baits ('free laptops') and fabricated urgency ('Only 5 left') to prompt user errors. Vetting indicators, reporting the sender, and refusing downloads protects you and your family."
  },
  {
    id: 3,
    question: "What is Two-Factor Authentication (2FA) and why should Cyber Club cadets use it?",
    options: [
      "When two physical keys must be turned simultaneously like in nuclear reactors.",
      "Entering passwords twice in row to ensure no typos.",
      "An extra layer of safety requiring BOTH a password AND a direct code sent to a phone/authenticator.",
      "A dual network system that speeds up download speeds."
    ],
    correctAnswer: 2,
    explanation: "2FA ensures that even if cyber criminals guess or steal your passkey, they cannot access your account without secondary verification from your active cellular device."
  },
  {
    id: 4,
    question: "While coding on microcontrollers, why shouldn't you connect an LED directly to a 5V power line without adding a resistor?",
    options: [
      "The LED will shine in rainbow colors instead of monochromatic lights.",
      "The microcontroller will turn back to clean binary code automatically.",
      "Excess current goes through the LED, likely burning it out or stressing the microcontroller pin.",
      "Resistors slow down electricity, making code execution run slower."
    ],
    correctAnswer: 2,
    explanation: "LEDs have tiny internal resistances. Resistors limit the current to safe operational criteria (e.g., typically 220 ohms for 5V signals) to prevent frying delicate physical silicon structures."
  }
];

export const PROJECT_GALLERY: ProjectItem[] = [
  {
    id: "proj_vlog",
    title: "Eco-Quest School Vlog",
    creator: "Tannu, Abhishek & Neha",
    grade: "Grade X",
    category: "content",
    desc: "A stunning cinematic multi-scene vlog highlighting recycling drives in PM Shri Campus. Features smooth lower-third overlays, drone panning cuts, and smart background acoustic leveling.",
    tags: ["Video Production", "Davinci Resolve", "Creative Design"],
    likes: 47,
    stars: 12,
    imagePrompt: "cinematic school vlog layout flat dark mockup vector digital content creators neon pink"
  },
  {
    id: "proj_lock",
    title: "Pass-Crypt Shield System",
    creator: "Rohit & Gagan",
    grade: "Grade IX",
    category: "cyber",
    desc: "A client-side interactive visual firewall simulating modern security metrics. Explains password complexity algorithms and converts logs to Vigenère encryptions on the fly.",
    tags: ["Security", "Vigenère Cipher", "ReactJS"],
    likes: 54,
    stars: 19,
    imagePrompt: "futuristic cyber sentinel firewall panel key lock security cyber blue neon grid"
  },
  {
    id: "proj_attendance",
    title: "Vidyalaya Smart Pivot Engine",
    creator: "Sneha & Ananya",
    grade: "Grade XII",
    category: "data",
    desc: "An automated workbook tracker linking lab computer reservations, sorting sorting-times dynamically, and visualizing patterns via interactive student metric rows.",
    tags: ["Algorithm Pro", "Pivot Tables", "Data Sorters"],
    likes: 38,
    stars: 9,
    imagePrompt: "isometric spreadsheet chart dashboard visualization bar data base emerald neon green"
  },
  {
    id: "proj_arduino",
    title: "IoT Safe Classroom Fire Ward",
    creator: "Arjun, Vinay & Rohit",
    grade: "Grade XI",
    category: "hardware",
    desc: "A scaled Arduino-backed automated climate responder utilizing smoke sensors, buzzer alerts, and an LCD temperature dashboard.",
    tags: ["Arduino Uno", "Microcontrollers", "IoT Circuitry"],
    likes: 62,
    stars: 25,
    imagePrompt: "retro microprocessor breadboard layout with orange led circuits wires hardware hackers"
  },
  {
    id: "proj_python",
    title: "Space Cadet 2D Arcade Engine",
    creator: "Karan & Sameer",
    grade: "Grade XI",
    category: "logic",
    desc: "A classic retro interactive coordinate shooter constructed in Pygame, implementing procedural collision patterns and optimized binary-search scoreboard caching.",
    tags: ["Python Programming", "Binary Math", "Game Logic"],
    likes: 49,
    stars: 14,
    imagePrompt: "retro pixelated 2d layout coordinate map space retro gaming console neon purple"
  }
];
