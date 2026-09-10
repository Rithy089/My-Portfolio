export type ProjectStatus = "Professional work" | "Completed demo";

export type Project = {
  title: string;
  kicker: string;
  summary: string;
  purpose: string;
  role: string;
  stack: string[];
  features: string[];
  engineering: string;
  outcome: string;
  status: ProjectStatus;
  liveUrl: string;
  liveLabel: string;
  repositoryUrl?: string;
  visual: "momoco" | "shop" | "game";
  image: string;
  imageAlt: string;
};

export type PrivateProject = {
  title: string;
  kicker: string;
  summary: string;
  stack: string[];
  features: string[];
  status: "Private";
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  contributions: string[];
};

export type SkillGroup = {
  label: string;
  skills: string[];
};

export const profile = {
  name: "Say Rithy",
  legalName: "Say Rithy",
  nickname: "Bobby",
  role: "Web Developer",
  location: "Phnom Penh, Cambodia",
  email: "sayrithy089@gmail.com",
  github: "https://github.com/Rithy089",
  linkedin: "https://www.linkedin.com/in/rithy-say-a59aa32a0/",
  cv: "/CV.pdf",
  summary:
    "I build responsive, reliable web applications and connect polished interfaces to practical backend integrations, automation, and deployment workflows.",
};

export const projects: Project[] = [
  {
    title: "Momoco Website & Business Workflow",
    kicker: "Brand experience connected to operations",
    summary:
      "A multilingual brand website and ordering experience connected to practical business workflows during my work at CVG2U CO., LTD.",
    purpose:
      "Give the Momoco brand a responsive web presence while supporting order-related activity beyond the public pages.",
    role: "I contributed to the frontend, product and order routes, backend handoff, workflow automation, testing, and Vercel deployment as a CVG2U web developer.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Google Apps Script",
      "Telegram API",
      "Vercel",
    ],
    features: [
      "Khmer and English browsing experience",
      "Responsive product, media, and order routes",
      "Server-side Google Sheets and Telegram workflow code",
    ],
    engineering:
      "Frontend requests were routed through server-side endpoints so integration credentials did not need to be exposed in browser code.",
    outcome:
      "The public Vercel preview remains available. Its product feed and connected order workflow are not currently verified end-to-end.",
    status: "Professional work",
    liveUrl: "https://momoco-neon.vercel.app/",
    liveLabel: "View Vercel Preview",
    repositoryUrl: "https://github.com/Rithy089/momoco-kh",
    visual: "momoco",
    image: "/projects/momoco.webp",
    imageAlt:
      "Momoco Vercel preview showing its Khmer navigation and red-and-gold skincare hero banner",
  },
  {
    title: "BobbyGames",
    kicker: "Cambodian-inspired browser arcade",
    summary:
      "A Cambodian-inspired browser mini-game platform combining original arcade experiences with Khmer cultural details, English/Khmer support, and responsive gameplay.",
    purpose:
      "Create original browser games that feel locally distinctive while remaining easy to discover, understand, and play across desktop and mobile devices.",
    role: "I designed and built the portal and four playable games, including game logic, canvas rendering, bilingual UI, responsive controls, local progress, testing, and deployment.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Canvas API",
      "i18next",
      "Vitest",
    ],
    features: [
      "Four original Cambodia-inspired games",
      "Keyboard, pointer, and touch-friendly controls",
      "English/Khmer content with light, dark, and system themes",
      "Guest progress, favorites, achievements, and local best scores",
    ],
    engineering:
      "Reusable game contracts isolate rules, rendering, input, audio, and cleanup, while unit and browser tests cover scoring, controls, accessibility, and responsive behavior.",
    outcome:
      "The public deployment currently supports guest play and device-local progress and scores. Supabase-backed accounts and global rankings are not part of the verified live experience.",
    status: "Completed demo",
    liveUrl: "https://bobbygames.vercel.app/",
    liveLabel: "Play Now",
    repositoryUrl: "https://github.com/Rithy089/Bobbygames",
    visual: "game",
    image: "/projects/bobbygames.webp",
    imageAlt:
      "BobbyGames homepage showing its dark Cambodian-inspired arcade dashboard, Mango Catch hero, and colorful original game cards",
  },
  {
    title: "Pocket Arcade",
    kicker: "Twelve-game browser arcade",
    summary:
      "A lightweight browser arcade built for quick breaks, with 12 distinct mini-games, clear game discovery, responsive controls, and device-local favorites.",
    purpose:
      "Offer instant, low-friction play with no downloads, paywalls, or account requirement.",
    role: "I built the arcade interface and 12 game implementations, including reusable game logic, keyboard and touch controls, search, category filters, random selection, local favorites, testing, and deployment.",
    stack: [
      "React",
      "TypeScript",
      "Vinext",
      "Vite",
      "Tailwind CSS",
      "Local Storage",
    ],
    features: [
      "12 playable puzzle, arcade, brain, strategy, and quick-play games",
      "Search, category filters, and Surprise Me discovery",
      "Keyboard and touch controls with accessible game dialogs",
      "Device-local favorites with no sign-up",
    ],
    engineering:
      "Shared pure game-logic helpers keep board behavior testable, while each game mounts in a focused dialog with isolated restart state and responsive controls.",
    outcome:
      "The public deployment provides all 12 games without downloads or sign-up, with working category discovery and favorites stored on the visitor's device.",
    status: "Completed demo",
    liveUrl: "https://pocket-arcade-eta.vercel.app/",
    liveLabel: "Play Now",
    repositoryUrl: "https://github.com/Rithy089/pocket-arcade",
    visual: "game",
    image: "/projects/pocket-arcade.webp",
    imageAlt:
      "Pocket Arcade homepage showing its white-and-purple game library with 2048, Snake, Memory Match, and Tic Tac Toe cards",
  },
  {
    title: "BobbyShop — 2026 Collection",
    kicker: "Bilingual smartphone discovery experience",
    summary:
      "A polished, responsive smartphone catalog for discovering, filtering, comparing, and inquiring about current devices in English or Khmer.",
    purpose:
      "Create a clear, locally relevant browsing experience for customers in Phnom Penh with manufacturer-sourced details and a direct Telegram inquiry path.",
    role: "I redesigned and built the static storefront, structured product rendering, bilingual content, search, filters, sorting, comparison, accessible dialogs, responsive interactions, and deployment.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive Design", "Vercel"],
    features: [
      "Search, brand filtering, and product sorting",
      "Side-by-side comparison for up to three phones",
      "Product detail dialogs and Telegram inquiries",
      "English and Khmer interface switching",
    ],
    engineering:
      "The experience stays dependency-free, renders its six-product catalog from structured JavaScript data, hosts its assets and fonts locally, and adapts animation for reduced-motion preferences.",
    outcome:
      "The deployed BobbyShop demo provides a working six-product catalog with search, filtering, sorting, comparison, product details, bilingual content, and inquiry links. Displayed prices are launch references, not verified local selling prices.",
    status: "Completed demo",
    liveUrl: "https://shop-easy-red.vercel.app/",
    liveLabel: "View Live Demo",
    repositoryUrl: "https://github.com/Rithy089/ShopEasy",
    visual: "shop",
    image: "/projects/bobbyshop.webp",
    imageAlt:
      "BobbyShop 2026 collection homepage showing its navigation, bilingual control, upgrade message, and iPhone 17 Pro showcase",
  },
];

export const privateProjects: PrivateProject[] = [
  {
    title: "Agent-System Dashboard",
    kicker: "Roles and commissions system",
    summary:
      "A private internal dashboard built around a secure, role-based architecture.",
    stack: ["React", "TypeScript", "Supabase"],
    features: [
      "Role-based access control",
      "Server-side security rules",
      "Automated commission tracking",
    ],
    status: "Private",
  },
  {
    title: "Google Sheets ↔ Telegram Automation",
    kicker: "Business workflow automation",
    summary:
      "A private automation workflow connecting Google Sheets activity to Telegram notifications and routine processing.",
    stack: ["Google Apps Script", "Telegram API", "Node.js"],
    features: [
      "Queue and retry handling",
      "Telegram operational alerts",
      "Scheduled daily reports",
    ],
    status: "Private",
  },
];

export const experience: Experience[] = [
  {
    role: "Web Developer",
    company: "CVG2U CO., LTD.",
    period: "Oct 2025 - May 2026",
    summary:
      "Developed and maintained company and brand web experiences, including the Momoco website and connected operational workflows.",
    contributions: [
      "Built responsive React interfaces and product experiences for desktop and mobile.",
      "Connected web flows to Google Apps Script, Google Sheets, and Telegram notifications.",
      "Improved usability, reliability, performance, and search visibility through iterative testing and optimization.",
      "Managed development and production delivery through GitHub and Vercel.",
    ],
  },
  {
    role: "Full-Stack Web Developer Intern",
    company: "E-Khmer Technology",
    period: "Jan 2024 - Apr 2024",
    summary:
      "Contributed to a web-based client-management application using Laravel Mix, React.js, PHP, and REST APIs.",
    contributions: [
      "Developed reusable pages and frontend components for client-management workflows.",
      "Connected interface behavior to backend APIs and validated data-driven states.",
      "Tested, debugged, and improved application behavior during collaborative development cycles.",
      "Used Git for source control and coordinated implementation with the project team.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Framer Motion",
      "React Router",
      "Responsive Design",
    ],
  },
  {
    label: "Backend",
    skills: [
      "Laravel",
      "PHP",
      "Node.js",
      "Express",
      "REST APIs",
      "Authentication",
    ],
  },
  {
    label: "Database",
    skills: ["MySQL", "Supabase", "PostgreSQL"],
  },
  {
    label: "Automation",
    skills: [
      "Google Apps Script",
      "Google Sheets",
      "Telegram Bots",
      "API Integration",
    ],
  },
  {
    label: "Tools & Deployment",
    skills: ["Git", "GitHub", "Vercel", "npm", "Postman", "Visual Studio Code"],
  },
];

export const education = {
  institution: "Royal University of Phnom Penh",
  field: "Computer Science",
  period: "2023 - 2025",
  wording: "Computer Science studies",
};

export type ProjectTranslation = Pick<
  Project,
  | "title"
  | "kicker"
  | "summary"
  | "purpose"
  | "role"
  | "features"
  | "engineering"
  | "outcome"
  | "liveLabel"
  | "imageAlt"
> & { status: string };

export const projectTranslationsKm: Record<string, ProjectTranslation> = {
  "Momoco Website & Business Workflow": {
    title: "វេបសាយ Momoco និងលំហូរការងារអាជីវកម្ម",
    kicker: "បទពិសោធន៍ម៉ាកដែលភ្ជាប់ទៅប្រតិបត្តិការ",
    summary:
      "វេបសាយម៉ាកពហុភាសា និងបទពិសោធន៍បញ្ជាទិញ ដែលភ្ជាប់ជាមួយលំហូរការងារអាជីវកម្មជាក់ស្តែង អំឡុងពេលខ្ញុំធ្វើការនៅ CVG2U CO., LTD។",
    purpose:
      "ផ្តល់ឱ្យម៉ាក Momoco នូវវេបសាយដែលឆ្លើយតបល្អលើគ្រប់ឧបករណ៍ ព្រមទាំងគាំទ្រសកម្មភាពពាក់ព័ន្ធនឹងការបញ្ជាទិញ។",
    role: "ខ្ញុំបានចូលរួមអភិវឌ្ឍ Frontend ផ្លូវទំព័រផលិតផល និងការបញ្ជាទិញ ការភ្ជាប់ Backend ស្វ័យប្រវត្តិកម្ម ការធ្វើតេស្ត និងការដាក់ដំណើរការលើ Vercel ក្នុងតួនាទីជាអ្នកអភិវឌ្ឍន៍វេបនៅ CVG2U។",
    features: [
      "បទពិសោធន៍ប្រើប្រាស់ជាភាសាខ្មែរ និងអង់គ្លេស",
      "ទំព័រផលិតផល មេឌៀ និងការបញ្ជាទិញដែលឆ្លើយតបល្អ",
      "កូដលំហូរការងារ Google Sheets និង Telegram នៅផ្នែក Server",
    ],
    engineering:
      "សំណើពី Frontend ត្រូវបានបញ្ជូនតាម Server endpoint ដើម្បីកុំឱ្យព័ត៌មានសម្ងាត់នៃការភ្ជាប់ប្រព័ន្ធបង្ហាញក្នុងកូដ Browser។",
    outcome:
      "ការសាកល្បងសាធារណៈលើ Vercel នៅតែអាចមើលបាន។ បញ្ជីផលិតផល និងលំហូរការបញ្ជាទិញដែលភ្ជាប់គ្នា មិនទាន់ត្រូវបានផ្ទៀងផ្ទាត់ពេញលេញនៅពេលនេះទេ។",
    status: "ការងារវិជ្ជាជីវៈ",
    liveLabel: "មើលការសាកល្បងលើ Vercel",
    imageAlt:
      "ការសាកល្បងវេបសាយ Momoco លើ Vercel ដែលបង្ហាញម៉ឺនុយភាសាខ្មែរ និងផ្ទាំងផលិតផលពណ៌ក្រហមនិងមាស",
  },
  BobbyGames: {
    title: "BobbyGames — ហ្គេម Arcade បែបខ្មែរ",
    kicker: "វេទិកា Mini-game ដែលបំផុសគំនិតពីកម្ពុជា",
    summary:
      "វេទិកា Mini-game លើ Browser បែបខ្មែរ ដែលរួមបញ្ចូលហ្គេម Arcade ដើមៗ ព័ត៌មានវប្បធម៌ខ្មែរ ភាសាអង់គ្លេស/ខ្មែរ និងការលេងដែលឆ្លើយតបល្អលើឧបករណ៍ផ្សេងៗ។",
    purpose:
      "បង្កើតហ្គេមលើ Browser ដែលមានអត្តសញ្ញាណកម្ពុជា និងងាយស្រួលស្វែងរក យល់ និងលេងទាំងលើកុំព្យូទ័រ និងទូរស័ព្ទ។",
    role: "ខ្ញុំបានរចនា និងអភិវឌ្ឍវេទិកា និងហ្គេមដែលអាចលេងបានចំនួន ៤ រួមមាន Logic ហ្គេម ការបង្ហាញតាម Canvas ផ្ទៃប្រើប្រាស់ពីរភាសា Controls ដែលឆ្លើយតប ទិន្នន័យក្នុងឧបករណ៍ ការធ្វើតេស្ត និងការដាក់ឱ្យដំណើរការ។",
    features: [
      "ហ្គេមដើមៗបែបកម្ពុជាចំនួន ៤",
      "Controls សម្រាប់ក្តារចុច Pointer និង Touch",
      "មាតិកាអង់គ្លេស/ខ្មែរ ជាមួយ Theme ភ្លឺ ងងឹត និងតាមប្រព័ន្ធ",
      "ដំណើរការជាភ្ញៀវ Favorites សមិទ្ធផល និងពិន្ទុល្អបំផុតក្នុងឧបករណ៍",
    ],
    engineering:
      "Game contract ដែលអាចប្រើឡើងវិញ បែងចែក Rules, Rendering, Input, Audio និង Cleanup ខណៈ Unit និង Browser tests គ្របដណ្តប់ Scoring, Controls, Accessibility និង Responsive behavior។",
    outcome:
      "ការដាក់ដំណើរការសាធារណៈបច្ចុប្បន្នគាំទ្រការលេងជាភ្ញៀវ និងរក្សាដំណើរការ និងពិន្ទុក្នុងឧបករណ៍។ Account ដែលភ្ជាប់ Supabase និងចំណាត់ថ្នាក់សកល មិនមែនជាផ្នែកនៃបទពិសោធន៍ផ្ទាល់ដែលបានផ្ទៀងផ្ទាត់ទេ។",
    status: "គំរូដែលបានបញ្ចប់",
    liveLabel: "លេងឥឡូវនេះ",
    imageAlt:
      "ទំព័រដើម BobbyGames ដែលបង្ហាញផ្ទាំង Arcade ពណ៌ងងឹតបែបកម្ពុជា ផ្ទាំង Mango Catch និងកាតហ្គេមដើមៗចម្រុះពណ៌",
  },
  "Pocket Arcade": {
    title: "Pocket Arcade",
    kicker: "Arcade លើ Browser ដែលមានហ្គេម ១២",
    summary:
      "Arcade លើ Browser សម្រាប់ពេលសម្រាកខ្លីៗ ដែលមាន Mini-game ខុសៗគ្នាចំនួន ១២ ការស្វែងរកហ្គេមច្បាស់ Controls ដែលឆ្លើយតប និង Favorites ក្នុងឧបករណ៍។",
    purpose:
      "ផ្តល់ការលេងភ្លាមៗដោយមិនត្រូវទាញយក មិនមាន Paywall និងមិនតម្រូវឱ្យបង្កើត Account។",
    role: "ខ្ញុំបានអភិវឌ្ឍផ្ទៃ Arcade និងហ្គេមចំនួន ១២ រួមមាន Game logic ដែលអាចប្រើឡើងវិញ Controls សម្រាប់ក្តារចុច និង Touch ការស្វែងរក តម្រងប្រភេទ ការជ្រើសរើសចៃដន្យ Favorites ក្នុងឧបករណ៍ ការធ្វើតេស្ត និងការដាក់ឱ្យដំណើរការ។",
    features: [
      "ហ្គេមដែលអាចលេងបានចំនួន ១២ ក្នុងប្រភេទ Puzzle, Arcade, Brain, Strategy និង Quick Play",
      "ស្វែងរក តម្រងតាមប្រភេទ និងមុខងារ Surprise Me",
      "Controls សម្រាប់ក្តារចុច និង Touch ជាមួយ Dialog ហ្គេមដែលអាចចូលប្រើបាន",
      "រក្សា Favorites ក្នុងឧបករណ៍ដោយមិនត្រូវចុះឈ្មោះ",
    ],
    engineering:
      "Helper សម្រាប់ Game logic ដែលមិនពឹង UI ធ្វើឱ្យការធ្វើតេស្ត Board behavior ងាយស្រួល ខណៈហ្គេមនីមួយៗបើកក្នុង Dialog ដាច់ដោយឡែក ជាមួយ Restart state និង Responsive controls។",
    outcome:
      "ការដាក់ដំណើរការសាធារណៈផ្តល់ហ្គេមទាំង ១២ ដោយមិនត្រូវទាញយក ឬចុះឈ្មោះ ជាមួយការស្វែងរកតាមប្រភេទ និង Favorites ដែលរក្សាទុកក្នុងឧបករណ៍អ្នកទស្សនា។",
    status: "គំរូដែលបានបញ្ចប់",
    liveLabel: "លេងឥឡូវនេះ",
    imageAlt:
      "ទំព័រដើម Pocket Arcade ដែលបង្ហាញបណ្ណាល័យហ្គេមពណ៌សនិងស្វាយ ជាមួយកាត 2048, Snake, Memory Match និង Tic Tac Toe",
  },
  "BobbyShop — 2026 Collection": {
    title: "BobbyShop — ជម្រើសឆ្នាំ ២០២៦",
    kicker: "បទពិសោធន៍ស្វែងរកស្មាតហ្វូនពីរភាសា",
    summary:
      "កាតាឡុកស្មាតហ្វូនទំនើបដែលឆ្លើយតបល្អ ជួយអ្នកទស្សនាស្វែងរក ត្រង តម្រៀប ប្រៀបធៀប និងសាកសួរអំពីឧបករណ៍ជាភាសាអង់គ្លេស ឬខ្មែរ។",
    purpose:
      "បង្កើតបទពិសោធន៍ស្វែងរកផលិតផលដែលច្បាស់ និងសមស្របសម្រាប់អ្នកប្រើប្រាស់នៅភ្នំពេញ ដោយមានព័ត៌មានយោងពីក្រុមហ៊ុនផលិត និងផ្លូវទាក់ទងផ្ទាល់តាម Telegram។",
    role: "ខ្ញុំបានរចនា និងអភិវឌ្ឍហាង Static នេះឡើងវិញ រួមមានការបង្ហាញផលិតផលពីទិន្នន័យ មាតិកាពីរភាសា ការស្វែងរក ត្រង តម្រៀប ប្រៀបធៀប ប្រអប់ព័ត៌មានលម្អិត អន្តរកម្ម Responsive និងការដាក់ឱ្យដំណើរការ។",
    features: [
      "ស្វែងរក ត្រងតាមម៉ាក និងតម្រៀបផលិតផល",
      "ប្រៀបធៀបទូរស័ព្ទរហូតដល់ ៣ គ្រឿង",
      "ព័ត៌មានលម្អិតផលិតផល និងការសាកសួរតាម Telegram",
      "ប្តូរផ្ទៃប្រើប្រាស់រវាងភាសាអង់គ្លេស និងខ្មែរ",
    ],
    engineering:
      "គម្រោងនេះដំណើរការដោយមិនពឹងលើ Runtime dependency បង្កើតកាតាឡុកផលិតផល ៦ មុខពីទិន្នន័យ JavaScript ដែលមានរចនាសម្ព័ន្ធ រក្សា Asset និង Font ក្នុងគម្រោង និងកែសម្រួលចលនាតាមការកំណត់ Reduced Motion។",
    outcome:
      "គំរូសាធារណៈ BobbyShop អាចប្រើបានជាមួយការស្វែងរក ត្រង តម្រៀប ប្រៀបធៀប ព័ត៌មានលម្អិត មាតិកាពីរភាសា និងតំណសាកសួរ។ តម្លៃដែលបង្ហាញគឺជាតម្លៃចាប់ផ្តើមយោង មិនមែនជាតម្លៃលក់ក្នុងស្រុកដែលបានផ្ទៀងផ្ទាត់ទេ។",
    status: "គំរូដែលបានបញ្ចប់",
    liveLabel: "មើលគំរូផ្ទាល់",
    imageAlt:
      "ទំព័រដើម BobbyShop ជម្រើសឆ្នាំ ២០២៦ ដែលបង្ហាញម៉ឺនុយ ប៊ូតុងពីរភាសា សារអំពីការដំឡើងថ្មី និងផ្ទាំង iPhone 17 Pro",
  },
};

export type PrivateProjectTranslation = Pick<
  PrivateProject,
  "title" | "kicker" | "summary" | "features"
> & { status: string };

export const privateProjectTranslationsKm: Record<
  string,
  PrivateProjectTranslation
> = {
  "Agent-System Dashboard": {
    title: "ផ្ទាំងគ្រប់គ្រង Agent-System",
    kicker: "ប្រព័ន្ធតួនាទី និងកម្រៃជើងសារ",
    summary:
      "ផ្ទាំងគ្រប់គ្រងផ្ទៃក្នុងឯកជន ដែលបង្កើតលើស្ថាបត្យកម្មមានសុវត្ថិភាព និងបែងចែកតាមតួនាទី។",
    features: [
      "ការគ្រប់គ្រងសិទ្ធិតាមតួនាទី",
      "ច្បាប់សុវត្ថិភាពនៅផ្នែក Server",
      "ការតាមដានកម្រៃជើងសារដោយស្វ័យប្រវត្តិ",
    ],
    status: "ឯកជន",
  },
  "Google Sheets ↔ Telegram Automation": {
    title: "ស្វ័យប្រវត្តិកម្ម Google Sheets ↔ Telegram",
    kicker: "ស្វ័យប្រវត្តិកម្មលំហូរការងារអាជីវកម្ម",
    summary:
      "លំហូរស្វ័យប្រវត្តិកម្មឯកជនដែលភ្ជាប់សកម្មភាពក្នុង Google Sheets ទៅការជូនដំណឹង Telegram និងដំណើរការប្រចាំថ្ងៃ។",
    features: [
      "ការគ្រប់គ្រងជួរការងារ និងការព្យាយាមម្តងទៀត",
      "ការជូនដំណឹងប្រតិបត្តិការតាម Telegram",
      "របាយការណ៍ប្រចាំថ្ងៃតាមកាលវិភាគ",
    ],
    status: "ឯកជន",
  },
};

export type ExperienceTranslation = Pick<
  Experience,
  "role" | "period" | "summary" | "contributions"
>;

export const experienceTranslationsKm: Record<string, ExperienceTranslation> = {
  "CVG2U CO., LTD.": {
    role: "អ្នកអភិវឌ្ឍន៍វេប",
    period: "តុលា 2025 - ឧសភា 2026",
    summary:
      "បានអភិវឌ្ឍ និងថែទាំវេបសាយរបស់ក្រុមហ៊ុន និងម៉ាក រួមទាំងវេបសាយ Momoco និងលំហូរការងារប្រតិបត្តិការដែលភ្ជាប់ជាមួយវា។",
    contributions: [
      "បានបង្កើតផ្ទៃ React ដែលឆ្លើយតបល្អ និងបទពិសោធន៍ផលិតផលសម្រាប់កុំព្យូទ័រ និងទូរស័ព្ទ។",
      "បានភ្ជាប់លំហូរវេបទៅ Google Apps Script, Google Sheets និងការជូនដំណឹង Telegram។",
      "បានកែលម្អភាពងាយប្រើ ស្ថេរភាព ល្បឿន និងភាពងាយស្វែងរកតាមរយៈការធ្វើតេស្តជាបន្តបន្ទាប់។",
      "បានគ្រប់គ្រងការអភិវឌ្ឍ និងការដាក់ដំណើរការតាម GitHub និង Vercel។",
    ],
  },
  "E-Khmer Technology": {
    role: "អ្នកហាត់ការអភិវឌ្ឍន៍វេប Full-Stack",
    period: "មករា 2024 - មេសា 2024",
    summary:
      "បានចូលរួមអភិវឌ្ឍកម្មវិធីគ្រប់គ្រងអតិថិជនលើវេប ដោយប្រើ Laravel Mix, React.js, PHP និង REST APIs។",
    contributions: [
      "បានបង្កើតទំព័រ និង Component ដែលអាចប្រើឡើងវិញសម្រាប់លំហូរគ្រប់គ្រងអតិថិជន។",
      "បានភ្ជាប់មុខងារ Frontend ទៅ Backend APIs និងផ្ទៀងផ្ទាត់ស្ថានភាពទិន្នន័យ។",
      "បានធ្វើតេស្ត ស្វែងរកកំហុស និងកែលម្អឥរិយាបថកម្មវិធីក្នុងការអភិវឌ្ឍជាក្រុម។",
      "បានប្រើ Git សម្រាប់គ្រប់គ្រងកូដ និងសហការអនុវត្តជាមួយក្រុមគម្រោង។",
    ],
  },
};

export const skillGroupTranslationsKm: Record<string, string> = {
  Frontend: "ផ្នែក Frontend",
  Backend: "ផ្នែក Backend",
  Database: "មូលដ្ឋានទិន្នន័យ",
  Automation: "ស្វ័យប្រវត្តិកម្ម",
  "Tools & Deployment": "ឧបករណ៍ និងការដាក់ដំណើរការ",
};

export const educationTranslationKm = {
  institution: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ",
  field: "វិទ្យាសាស្ត្រកុំព្យូទ័រ",
  period: "2023 - 2025",
  wording: "ការសិក្សាផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ",
};
