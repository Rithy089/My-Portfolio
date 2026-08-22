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
  visual: "momoco" | "shop";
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
    title: "ShopEasy Product Catalog",
    kicker: "Responsive bilingual storefront demo",
    summary:
      "A working smartphone catalog focused on responsive product discovery and a clear bilingual browsing experience.",
    purpose:
      "Practice building an approachable storefront interface that helps visitors scan, filter, and compare products.",
    role: "I built the responsive layout, product rendering, brand filters, language switcher, and detail modal in vanilla web technologies.",
    stack: ["HTML", "CSS", "JavaScript", "Responsive Design", "Vercel"],
    features: [
      "English and Khmer interface switching",
      "Brand filters and generated product cards",
      "Keyboard-operable product detail dialogs",
    ],
    engineering:
      "The project keeps the interaction model dependency-free and generates the catalog from structured JavaScript data.",
    outcome:
      "The public demo is available and its browsing, filters, language switcher, and product details are working.",
    status: "Completed demo",
    liveUrl: "https://shop-easy-red.vercel.app/",
    liveLabel: "View Live Demo",
    repositoryUrl: "https://github.com/Rithy089/ShopEasy",
    visual: "shop",
    image: "/projects/shopeasy.webp",
    imageAlt:
      "ShopEasy live demo showing its navigation, language controls, and purple smartphone storefront hero",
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
  "ShopEasy Product Catalog": {
    title: "កាតាឡុកផលិតផល ShopEasy",
    kicker: "គំរូហាងអនឡាញពីរភាសាដែលឆ្លើយតបល្អ",
    summary:
      "កាតាឡុកស្មាតហ្វូនដែលដំណើរការបាន ដោយផ្តោតលើការស្វែងរកផលិតផល និងបទពិសោធន៍ប្រើប្រាស់ពីរភាសាដែលងាយយល់។",
    purpose:
      "អនុវត្តការបង្កើតផ្ទៃប្រើប្រាស់ហាងអនឡាញដែលជួយឱ្យអ្នកទស្សនាងាយមើល ត្រង និងប្រៀបធៀបផលិតផល។",
    role: "ខ្ញុំបានបង្កើតប្លង់ឆ្លើយតប ការបង្ហាញផលិតផល តម្រងតាមម៉ាក ប៊ូតុងប្តូរភាសា និងប្រអប់ព័ត៌មានលម្អិត ដោយប្រើបច្ចេកវិទ្យាវេបមូលដ្ឋាន។",
    features: [
      "ប្តូរផ្ទៃប្រើប្រាស់រវាងភាសាអង់គ្លេស និងខ្មែរ",
      "តម្រងតាមម៉ាក និងកាតផលិតផលដែលបង្កើតពីទិន្នន័យ",
      "ប្រអប់ព័ត៌មានលម្អិតផលិតផលដែលអាចប្រើដោយក្តារចុច",
    ],
    engineering:
      "គម្រោងនេះរក្សាអន្តរកម្មដោយមិនពឹងលើ Library ខាងក្រៅ និងបង្កើតកាតាឡុកពីទិន្នន័យ JavaScript ដែលមានរចនាសម្ព័ន្ធ។",
    outcome:
      "គំរូសាធារណៈអាចប្រើបាន ហើយការមើលផលិតផល តម្រង ប្តូរភាសា និងព័ត៌មានលម្អិតដំណើរការត្រឹមត្រូវ។",
    status: "គំរូដែលបានបញ្ចប់",
    liveLabel: "មើលគំរូផ្ទាល់",
    imageAlt:
      "គំរូ ShopEasy ដែលបង្ហាញម៉ឺនុយ ប៊ូតុងភាសា និងផ្ទាំងហាងស្មាតហ្វូនពណ៌ស្វាយ",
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
