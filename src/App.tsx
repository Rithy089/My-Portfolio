import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./App.css";
import {
  education,
  educationTranslationKm,
  experience,
  experienceTranslationsKm,
  privateProjects,
  privateProjectTranslationsKm,
  profile,
  projects,
  projectTranslationsKm,
  skillGroups,
  skillGroupTranslationsKm,
  type PrivateProject,
  type Project,
  type SkillGroup,
} from "./data/portfolio";

type Language = "en" | "km";

function LanguageFlag({ language }: { language: Language }) {
  if (language === "km") {
    return (
      <svg
        className="language-flag"
        viewBox="0 0 30 20"
        aria-hidden="true"
        focusable="false"
      >
        <path fill="#032ea1" d="M0 0h30v20H0z" />
        <path fill="#e00025" d="M0 5h30v10H0z" />
        <g fill="#fff">
          <path d="M6 13h18v1H6zm1-1h16v1H7zm2-2h12v2H9zm1-1h10v1H10z" />
          <path d="m9 9 1.5-2L12 9zm4 0 2-4 2 4zm5 0 1.5-2L21 9z" />
          <path d="M10 8h1v2h-1zm4.5-2h1v4h-1zM19 8h1v2h-1z" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="language-flag"
      viewBox="0 0 38 20"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="#fff" d="M0 0h38v20H0z" />
      <path
        fill="#b22234"
        d="M0 0h38v1.54H0zm0 3.08h38v1.54H0zm0 3.07h38v1.54H0zm0 3.08h38v1.54H0zm0 3.08h38v1.54H0zm0 3.07h38v1.54H0zm0 3.08h38V20H0z"
      />
      <path fill="#3c3b6e" d="M0 0h15.2v10.77H0z" />
      <g fill="#fff">
        {[1.5, 4.5, 7.5, 10.5, 13.5].map((x) => (
          <circle key={`top-${x}`} cx={x} cy="1.5" r="0.48" />
        ))}
        {[3, 6, 9, 12].map((x) => (
          <circle key={`second-${x}`} cx={x} cy="3.5" r="0.48" />
        ))}
        {[1.5, 4.5, 7.5, 10.5, 13.5].map((x) => (
          <circle key={`third-${x}`} cx={x} cy="5.5" r="0.48" />
        ))}
        {[3, 6, 9, 12].map((x) => (
          <circle key={`fourth-${x}`} cx={x} cy="7.5" r="0.48" />
        ))}
        {[1.5, 4.5, 7.5, 10.5, 13.5].map((x) => (
          <circle key={`bottom-${x}`} cx={x} cy="9.5" r="0.48" />
        ))}
      </g>
    </svg>
  );
}

const copy = {
  en: {
    name: "SAY RITHY",
    brandRole: "WEB DEVELOPER",
    nav: {
      work: "Work",
      experience: "Experience",
      skills: "Skills",
      about: "About",
      contact: "Contact",
    },
    availability: "Available for web development opportunities",
    eyebrow: "Web developer in Phnom Penh",
    heroLead: "I build web experiences that connect to real workflows.",
    heroSummary: profile.summary,
    viewWork: "View my work",
    contactMe: "Contact me",
    downloadCv: "Download CV",
    workTitle: "Featured projects",
    workSubtitle:
      "Public builds and selected private systems that show how I approach interfaces, data, and real workflows.",
    experienceTitle: "Experience",
    experienceSubtitle:
      "Practical contributions across frontend delivery, integrations, and team development.",
    skillsTitle: "Technical skills",
    skillsSubtitle:
      "Technologies supported by my work, public code, and current CV.",
    aboutTitle: "Developer mindset",
    aboutSubtitle:
      "I care about the layer between a good interface and a dependable workflow.",
    aboutBody:
      "My strongest work connects responsive frontend experiences to APIs, data, automation, and deployment. I enjoy making systems easier to use and easier to maintain, then validating the details across devices.",
    currently: "Currently focused on",
    focus:
      "Junior-mid web development roles, remote collaboration, and freelance websites or web applications.",
    education: "Education",
    contactTitle: "Have a useful problem to solve?",
    contactBody:
      "I am open to web development roles and freelance projects where thoughtful interfaces and practical integrations matter.",
    emailMe: "Email me",
    menu: "Open navigation",
    close: "Close navigation",
    skip: "Skip to main content",
    primaryNavigation: "Primary navigation",
    mobileNavigation: "Mobile navigation",
    currentPreview: "Current live preview",
    myRole: "My role",
    currentOutcome: "Current outcome",
    projectNotes: "Project notes",
    purpose: "Purpose",
    engineeringDecision: "Engineering decision",
    sourceCode: "Source code",
    keyFeatures: "key features",
    technologies: "technologies",
    opensNewTab: "opens in a new tab",
    privateSystemsLabel: "Private / Systems",
    privateSystemsTitle: "Selected private systems",
    privateSystemsBody:
      "Practical internal tools and automation work. Details stay intentionally limited because the code and data are private.",
    privateProjectNote:
      "Private project — public demo and source are not available.",
    profileLabel: "Profile_089",
    online: "Online",
    profileRole: "Web Developer",
    profileLocation: "Phnom Penh, Cambodia",
    scroll: "Scroll",
    backToTop: "Back to top",
    sectionLabels: {
      work: "Work",
      experience: "Experience",
      skills: "Stack",
      about: "About",
      contact: "Contact",
    },
    cursor: {
      top: "TOP",
      go: "GO",
      switch: "SWITCH",
      menu: "MENU",
      view: "VIEW",
      open: "OPEN",
      save: "SAVE",
      mail: "MAIL",
      scroll: "SCROLL",
    },
  },
  km: {
    name: "សយ រិទ្ធី",
    brandRole: "អ្នកអភិវឌ្ឍន៍វេប",
    nav: {
      work: "គម្រោង",
      experience: "បទពិសោធន៍",
      skills: "ជំនាញ",
      about: "អំពីខ្ញុំ",
      contact: "ទំនាក់ទំនង",
    },
    availability: "បើកទទួលឱកាសការងារផ្នែកអភិវឌ្ឍន៍វេប",
    eyebrow: "អ្នកអភិវឌ្ឍន៍វេបនៅភ្នំពេញ",
    heroLead:
      "ខ្ញុំបង្កើតផ្ទៃប្រើប្រាស់ដែលមានគុណភាព និងភ្ជាប់ទៅនឹងលំហូរការងារអាជីវកម្មពិតប្រាកដ។",
    heroSummary:
      "ខ្ញុំបង្កើតកម្មវិធីវេបដែលឆ្លើយតបល្អ មានស្ថេរភាព និងផ្តោតលើអ្នកប្រើប្រាស់ ជាមួយការភ្ជាប់ Backend ស្វ័យប្រវត្តិកម្ម និងការដាក់ឱ្យដំណើរការ។",
    viewWork: "មើលគម្រោង",
    contactMe: "ទាក់ទងខ្ញុំ",
    downloadCv: "ទាញយក CV",
    workTitle: "គម្រោងសំខាន់ៗ",
    workSubtitle:
      "គម្រោងសាធារណៈ និងប្រព័ន្ធឯកជនដែលបង្ហាញពីរបៀបខ្ញុំធ្វើការជាមួយផ្ទៃប្រើប្រាស់ ទិន្នន័យ និងលំហូរការងារជាក់ស្តែង។",
    experienceTitle: "បទពិសោធន៍",
    experienceSubtitle:
      "ការងារផ្នែក Frontend ការភ្ជាប់ប្រព័ន្ធ និងការអភិវឌ្ឍជាក្រុម។",
    skillsTitle: "ជំនាញបច្ចេកទេស",
    skillsSubtitle:
      "បច្ចេកវិទ្យាដែលមានភស្តុតាងពីការងារ កូដសាធារណៈ និង CV បច្ចុប្បន្ន។",
    aboutTitle: "របៀបគិតរបស់អ្នកអភិវឌ្ឍន៍",
    aboutSubtitle:
      "ខ្ញុំយកចិត្តទុកដាក់លើការភ្ជាប់រវាង UI ល្អ និងលំហូរការងារដែលអាចទុកចិត្តបាន។",
    aboutBody:
      "ការងារដែលខ្ញុំចូលចិត្តបំផុតគឺការភ្ជាប់ Frontend ទៅ API ទិន្នន័យ ស្វ័យប្រវត្តិកម្ម និងការដាក់ឱ្យប្រើប្រាស់។ ខ្ញុំចូលចិត្តធ្វើឱ្យប្រព័ន្ធងាយប្រើ ងាយថែទាំ និងដំណើរការល្អលើឧបករណ៍ផ្សេងៗ។",
    currently: "បច្ចុប្បន្នផ្តោតលើ",
    focus:
      "តួនាទីអភិវឌ្ឍន៍វេបកម្រិតដំបូងដល់មធ្យម ការសហការពីចម្ងាយ និងគម្រោងវេបឯករាជ្យ។",
    education: "ការសិក្សា",
    contactTitle: "មានបញ្ហាដែលគួរឱ្យចាប់អារម្មណ៍ដើម្បីដោះស្រាយមែនទេ?",
    contactBody:
      "ខ្ញុំបើកទទួលឱកាសការងារអភិវឌ្ឍន៍វេប និងគម្រោងឯករាជ្យដែលត្រូវការផ្ទៃប្រើប្រាស់ល្អ និងការភ្ជាប់ប្រព័ន្ធជាក់ស្តែង។",
    emailMe: "ផ្ញើអ៊ីមែល",
    menu: "បើកម៉ឺនុយ",
    close: "បិទម៉ឺនុយ",
    skip: "រំលងទៅមាតិកាសំខាន់",
    primaryNavigation: "ការរុករកសំខាន់",
    mobileNavigation: "ការរុករកលើទូរស័ព្ទ",
    currentPreview: "ការសាកល្បងដែលអាចមើលបាន",
    myRole: "តួនាទីរបស់ខ្ញុំ",
    currentOutcome: "លទ្ធផលបច្ចុប្បន្ន",
    projectNotes: "កំណត់ចំណាំគម្រោង",
    purpose: "គោលបំណង",
    engineeringDecision: "ការសម្រេចចិត្តផ្នែកបច្ចេកទេស",
    sourceCode: "កូដប្រភព",
    keyFeatures: "មុខងារសំខាន់ៗ",
    technologies: "បច្ចេកវិទ្យា",
    opensNewTab: "បើកក្នុងផ្ទាំងថ្មី",
    privateSystemsLabel: "ប្រព័ន្ធឯកជន",
    privateSystemsTitle: "ប្រព័ន្ធឯកជនដែលបានជ្រើសរើស",
    privateSystemsBody:
      "ឧបករណ៍ផ្ទៃក្នុង និងការងារស្វ័យប្រវត្តិកម្មជាក់ស្តែង។ ព័ត៌មានលម្អិតត្រូវបានកំណត់ ព្រោះកូដ និងទិន្នន័យជាឯកជន។",
    privateProjectNote:
      "គម្រោងឯកជន — មិនមានគំរូសាធារណៈ ឬកូដប្រភពសម្រាប់បង្ហាញទេ។",
    profileLabel: "ប្រវត្តិរូប_089",
    online: "កំពុងអនឡាញ",
    profileRole: "អ្នកអភិវឌ្ឍន៍វេប",
    profileLocation: "ភ្នំពេញ ប្រទេសកម្ពុជា",
    scroll: "រំកិលចុះ",
    backToTop: "ត្រឡប់ទៅខាងលើ",
    sectionLabels: {
      work: "គម្រោង",
      experience: "បទពិសោធន៍",
      skills: "ជំនាញ",
      about: "អំពីខ្ញុំ",
      contact: "ទំនាក់ទំនង",
    },
    cursor: {
      top: "លើ",
      go: "ទៅ",
      switch: "ប្តូរ",
      menu: "ម៉ឺនុយ",
      view: "មើល",
      open: "បើក",
      save: "រក្សា",
      mail: "អ៊ីមែល",
      scroll: "ចុះ",
    },
  },
};

const roles: Record<Language, string[]> = {
  en: ["React Developer", "Frontend Developer", "Full-Stack Builder"],
  km: [
    "អ្នកអភិវឌ្ឍន៍ React",
    "អ្នកអភិវឌ្ឍន៍ Frontend",
    "អ្នកបង្កើត Full-Stack",
  ],
};
const sectionIds = [
  "work",
  "experience",
  "skills",
  "about",
  "contact",
] as const;

function ArrowIcon({ external = false }: { external?: boolean }) {
  return external ? (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M7 4h9v9M16 4 7 13M13 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function CodeMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36">
      <path d="m13 10-7 8 7 8M23 10l7 8-7 8M21 6l-6 24" />
    </svg>
  );
}

function CustomCursor() {
  const pointerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    const pointer = pointerRef.current;
    const glow = glowRef.current;
    if (!pointer || !glow) return;

    root.classList.add("cursor-enhanced");
    let targetX = -40;
    let targetY = -40;
    let currentX = -40;
    let currentY = -40;
    let glowX = -400;
    let glowY = -400;
    let hasPosition = false;
    let frame = 0;

    const updateState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      const labelled = element?.closest<HTMLElement>("[data-cursor]");
      const interactive = element?.closest("a, button");
      const native = element?.closest(
        "input, textarea, select, [contenteditable='true']",
      );
      const label = labelled?.dataset.cursor ?? (interactive ? "GO" : "");
      pointer.dataset.label = label;
      const labelElement = pointer.querySelector("span");
      if (labelElement) labelElement.textContent = label;
      pointer.classList.toggle("is-interactive", Boolean(label));
      pointer.classList.toggle("is-hidden", Boolean(native));
      glow.classList.toggle("is-interactive", Boolean(label));
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!hasPosition) {
        currentX = targetX;
        currentY = targetY;
        glowX = targetX;
        glowY = targetY;
        hasPosition = true;
      }
      updateState(event.target);
    };
    const animatePointer = () => {
      currentX += (targetX - currentX) * 0.38;
      currentY += (targetY - currentY) * 0.38;
      glowX += (targetX - glowX) * 0.14;
      glowY += (targetY - glowY) * 0.14;
      pointer.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      frame = window.requestAnimationFrame(animatePointer);
    };
    const handleLeave = () => {
      pointer.classList.add("is-offscreen");
      glow.classList.add("is-offscreen");
    };
    const handleEnter = () => {
      pointer.classList.remove("is-offscreen");
      glow.classList.remove("is-offscreen");
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);
    frame = window.requestAnimationFrame(animatePointer);

    return () => {
      root.classList.remove("cursor-enhanced");
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-glow is-offscreen"
        aria-hidden="true"
      />
      <div
        ref={pointerRef}
        className="custom-cursor is-hidden is-offscreen"
        aria-hidden="true"
      >
        <svg className="cursor-shape" viewBox="0 0 20 20">
          <path d="M10 1v18M1 10h18" />
        </svg>
        <span />
      </div>
    </>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="section-heading">
      <span className="section-index">{eyebrow}</span>
      <motion.div
        className="heading-mask"
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.h2
          variants={{ hidden: { y: "105%" }, visible: { y: 0 } }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h2>
      </motion.div>
      <p>{subtitle}</p>
    </div>
  );
}

function ProjectVisual({
  project,
  imageAlt,
  previewLabel,
}: {
  project: Project;
  imageAlt: string;
  previewLabel: string;
}) {
  return (
    <figure className={`project-visual project-visual--${project.visual}`}>
      <img
        src={project.image}
        alt={imageAlt}
        width="1440"
        height="900"
        loading="lazy"
      />
      <figcaption>
        <span aria-hidden="true" />
        {previewLabel}
      </figcaption>
    </figure>
  );
}

function ProjectCard({
  project,
  index,
  language,
}: {
  project: Project;
  index: number;
  language: Language;
}) {
  const text = copy[language];
  const content =
    language === "km" ? projectTranslationsKm[project.title] : project;

  return (
    <Reveal className="project-card" delay={index * 0.06}>
      <article>
        <a
          className="project-visual-link"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor={text.cursor.view}
          aria-label={`${content.liveLabel}: ${content.title} (${text.opensNewTab})`}
        >
          <ProjectVisual
            project={project}
            imageAlt={content.imageAlt}
            previewLabel={text.currentPreview}
          />
        </a>
        <div className="project-copy">
          <div className="project-meta">
            <span>0{index + 1}</span>
            <span
              className={`status status--${project.status.toLowerCase().replaceAll(" ", "-")}`}
            >
              {content.status}
            </span>
          </div>
          <p className="project-kicker">{content.kicker}</p>
          <h3>{content.title}</h3>
          <p className="project-summary">{content.summary}</p>
          <dl className="case-study-grid">
            <div>
              <dt>{text.myRole}</dt>
              <dd>{content.role}</dd>
            </div>
            <div>
              <dt>{text.currentOutcome}</dt>
              <dd>{content.outcome}</dd>
            </div>
          </dl>
          <ul
            className="feature-list"
            aria-label={`${content.title}: ${text.keyFeatures}`}
          >
            {content.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div
            className="tag-list"
            aria-label={`${content.title}: ${text.technologies}`}
          >
            {project.stack.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <details className="project-notes">
            <summary>{text.projectNotes}</summary>
            <div>
              <p>
                <strong>{text.purpose}</strong>
                {content.purpose}
              </p>
              <p>
                <strong>{text.engineeringDecision}</strong>
                {content.engineering}
              </p>
            </div>
          </details>
          <div className="project-actions">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor={text.cursor.open}
            >
              {content.liveLabel}
              <ArrowIcon external />
            </a>
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor={text.cursor.open}
              >
                {text.sourceCode}
                <ArrowIcon external />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function PrivateProjectCard({
  project,
  index,
  language,
}: {
  project: PrivateProject;
  index: number;
  language: Language;
}) {
  const text = copy[language];
  const content =
    language === "km" ? privateProjectTranslationsKm[project.title] : project;

  return (
    <Reveal className="private-project-card" delay={index * 0.08}>
      <article>
        <div className="private-project-visual" aria-hidden="true">
          <span className="private-project-command">
            {language === "km" ? "ឯកជន" : "PRIVATE"}://0{index + 1}
          </span>
          <div className="system-map">
            <i />
            <i />
            <i />
            <span />
          </div>
          <svg viewBox="0 0 28 28">
            <rect x="6" y="12" width="16" height="12" rx="2" />
            <path d="M9.5 12V8.5a4.5 4.5 0 0 1 9 0V12M14 17v3" />
          </svg>
        </div>
        <div className="private-project-copy">
          <div className="project-meta">
            <span>0{projects.length + index + 1}</span>
            <span className="status status--private">{content.status}</span>
          </div>
          <p className="project-kicker">{content.kicker}</p>
          <h3>{content.title}</h3>
          <p className="project-summary">{content.summary}</p>
          <ul
            className="feature-list"
            aria-label={`${content.title}: ${text.keyFeatures}`}
          >
            {content.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div
            className="tag-list"
            aria-label={`${content.title}: ${text.technologies}`}
          >
            {project.stack.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <p className="private-project-note">{text.privateProjectNote}</p>
        </div>
      </article>
    </Reveal>
  );
}

function SkillsRow({
  group,
  index,
  language,
}: {
  group: SkillGroup;
  index: number;
  language: Language;
}) {
  return (
    <div className="skills-row">
      <p>
        {language === "km"
          ? skillGroupTranslationsKm[group.label]
          : group.label}
      </p>
      <div className="marquee-viewport">
        <div
          className={`marquee-track ${index % 2 === 1 ? "is-reversed" : ""}`}
        >
          {[false, true].map((duplicate) => (
            <ul
              className="marquee-set"
              aria-hidden={duplicate || undefined}
              key={duplicate ? "copy" : "source"}
            >
              {group.skills.map((skill) => (
                <li
                  key={`${duplicate ? "copy" : "source"}-${skill}`}
                  tabIndex={duplicate ? -1 : 0}
                >
                  <span aria-hidden="true">+</span>
                  {skill}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const text = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "km"
        ? "សយ រិទ្ធី | អ្នកអភិវឌ្ឍន៍វេបនៅភ្នំពេញ"
        : "Say Rithy | Web Developer in Phnom Penh";
  }, [language]);
  useEffect(() => {
    const clearUrlFragment = () => {
      if (!window.location.hash) return;
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    };

    clearUrlFragment();
    window.addEventListener("hashchange", clearUrlFragment);
    return () => window.removeEventListener("hashchange", clearUrlFragment);
  }, []);
  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles[language].length),
      2600,
    );
    return () => window.clearInterval(timer);
  }, [language, reduceMotion]);
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const activationLine = Math.min(window.innerHeight * 0.34, 280);
      let currentSection = sections[0]?.id ?? "work";

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        currentSection = section.id;
      }

      setActiveSection((current) =>
        current === currentSection ? current : currentSection,
      );
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const navigation = sectionIds.map((id) => ({ id, label: text.nav[id] }));
  const handleLanguageToggle = () => {
    setRoleIndex(0);
    setLanguage((current) => (current === "en" ? "km" : "en"));
  };
  const handleSectionNavigation = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    options: { closeMenu?: boolean; focusTarget?: boolean } = {},
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    );

    if (options.closeMenu) setMenuOpen(false);
    if (options.focusTarget) {
      window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  };

  return (
    <>
      <CustomCursor />
      <a
        className="skip-link"
        href="#main"
        onClick={(event) =>
          handleSectionNavigation(event, "main", { focusTarget: true })
        }
      >
        {text.skip}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="#main"
            onClick={(event) => handleSectionNavigation(event, "main")}
            data-cursor={text.cursor.top}
            aria-label={`${text.name}, ${text.backToTop}`}
          >
            <span className="brand-mark">
              <CodeMark />
            </span>
            <span>
              <strong>{text.name}</strong>
              <small>{text.brandRole}</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label={text.primaryNavigation}>
            {navigation.map((item, index) => (
              <a
                href={`#${item.id}`}
                key={item.id}
                onClick={(event) => handleSectionNavigation(event, item.id)}
                className={activeSection === item.id ? "is-active" : ""}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                data-cursor={text.cursor.go}
              >
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-tools">
            <button
              className="language-toggle"
              type="button"
              onClick={handleLanguageToggle}
              aria-label={
                language === "en" ? "Switch to Khmer" : "ប្តូរទៅភាសាអង់គ្លេស"
              }
              data-cursor={text.cursor.switch}
            >
              <LanguageFlag language={language === "en" ? "km" : "en"} />
              <span>{language === "en" ? "KH" : "EN"}</span>
            </button>
            <button
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? text.close : text.menu}
              data-cursor={text.cursor.menu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={text.mobileNavigation}
          >
            <motion.nav
              initial={reduceMotion ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>
                sayrithy@portfolio:~${" "}
                {language === "km" ? "ផ្លូវទៅ" : "navigate"}
              </p>
              {navigation.map((item, index) => (
                <a
                  href={`#${item.id}`}
                  key={item.id}
                  onClick={(event) =>
                    handleSectionNavigation(event, item.id, {
                      closeMenu: true,
                    })
                  }
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>06</span>
                {text.emailMe}
              </a>
            </motion.nav>
            <button
              className="menu-backdrop"
              onClick={() => setMenuOpen(false)}
              aria-label={text.close}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-noise" aria-hidden="true" />
          <div className="hero-shell">
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.09 } },
              }}
            >
              <motion.div
                className="availability"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <span />
                {text.availability}
              </motion.div>
              <motion.p
                className="hero-eyebrow"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {text.eyebrow}
              </motion.p>
              <div className="hero-title-mask">
                <motion.h1
                  id="hero-title"
                  variants={{ hidden: { y: "105%" }, visible: { y: 0 } }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {text.heroLead}
                </motion.h1>
              </div>
              <motion.div
                className="role-line"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <span>{text.name} /</span>
                <span className="role-window" aria-live="polite">
                  <strong>{roles[language][roleIndex]}</strong>
                </span>
              </motion.div>
              <motion.p
                className="hero-summary"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {text.heroSummary}
              </motion.p>
              <motion.div
                className="hero-actions"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <a
                  className="button button--primary"
                  href="#work"
                  onClick={(event) => handleSectionNavigation(event, "work")}
                  data-cursor={text.cursor.view}
                >
                  {text.viewWork}
                  <ArrowIcon />
                </a>
                <a
                  className="button button--secondary"
                  href="#contact"
                  onClick={(event) => handleSectionNavigation(event, "contact")}
                  data-cursor={text.cursor.go}
                >
                  {text.contactMe}
                </a>
              </motion.div>
              <motion.div
                className="hero-links"
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              >
                <a href={profile.cv} download data-cursor={text.cursor.save}>
                  {text.downloadCv}
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={text.cursor.open}
                >
                  GitHub <ArrowIcon external />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={text.cursor.open}
                >
                  LinkedIn <ArrowIcon external />
                </a>
              </motion.div>
            </motion.div>
            <motion.aside
              className="hero-profile"
              initial={
                reduceMotion ? false : { opacity: 0, scale: 0.94, rotate: 1.5 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="profile-frame">
                <div className="profile-frame-top">
                  <span>{text.profileLabel}</span>
                  <span>{text.online}</span>
                </div>
                <div className="profile-photo-wrap">
                  <img
                    src="/Me.webp"
                    alt={
                      language === "km"
                        ? "សយ រិទ្ធី អ្នកអភិវឌ្ឍន៍វេបនៅភ្នំពេញ"
                        : "Say Rithy, web developer in Phnom Penh"
                    }
                    width="1088"
                    height="1450"
                    fetchPriority="high"
                  />
                  <div className="profile-scan" aria-hidden="true" />
                </div>
                <div className="profile-card-footer">
                  <span>{text.profileRole}</span>
                  <span>{text.profileLocation}</span>
                </div>
              </div>
              <span className="profile-coordinate" aria-hidden="true">
                11.5564° N / 104.9282° E
              </span>
            </motion.aside>
          </div>
          <a
            className="scroll-cue"
            href="#work"
            onClick={(event) => handleSectionNavigation(event, "work")}
            aria-label={`${text.scroll}: ${text.workTitle}`}
            data-cursor={text.cursor.scroll}
          >
            <span>{text.scroll}</span>
            <i />
          </a>
        </section>

        <section
          className="section section--work"
          id="work"
          aria-labelledby="work-heading"
        >
          <div className="section-shell">
            <div id="work-heading">
              <SectionHeading
                eyebrow={`01 / ${text.sectionLabels.work}`}
                title={text.workTitle}
                subtitle={text.workSubtitle}
              />
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <ProjectCard
                  project={project}
                  index={index}
                  language={language}
                  key={project.title}
                />
              ))}
            </div>
            <Reveal className="private-projects-heading">
              <span>{text.privateSystemsLabel}</span>
              <div>
                <h3>{text.privateSystemsTitle}</h3>
                <p>{text.privateSystemsBody}</p>
              </div>
            </Reveal>
            <div className="private-project-grid">
              {privateProjects.map((project, index) => (
                <PrivateProjectCard
                  project={project}
                  index={index}
                  language={language}
                  key={project.title}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          className="section section--experience"
          id="experience"
          aria-labelledby="experience-heading"
        >
          <div className="section-shell">
            <div id="experience-heading">
              <SectionHeading
                eyebrow={`02 / ${text.sectionLabels.experience}`}
                title={text.experienceTitle}
                subtitle={text.experienceSubtitle}
              />
            </div>
            <div className="timeline">
              {experience.map((item, index) => {
                const content =
                  language === "km"
                    ? experienceTranslationsKm[item.company]
                    : item;
                return (
                  <Reveal
                    className="timeline-item"
                    delay={index * 0.08}
                    key={`${item.company}-${item.role}`}
                  >
                    <div className="timeline-marker" aria-hidden="true">
                      <span />
                    </div>
                    <div className="timeline-period">{content.period}</div>
                    <article>
                      <p>{item.company}</p>
                      <h3>{content.role}</h3>
                      <strong>{content.summary}</strong>
                      <ul>
                        {content.contributions.map((contribution) => (
                          <li key={contribution}>{contribution}</li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="section section--skills"
          id="skills"
          aria-labelledby="skills-heading"
        >
          <div className="section-shell">
            <div id="skills-heading">
              <SectionHeading
                eyebrow={`03 / ${text.sectionLabels.skills}`}
                title={text.skillsTitle}
                subtitle={text.skillsSubtitle}
              />
            </div>
          </div>
          <div className="skills-shell">
            {skillGroups.map((group, index) => (
              <SkillsRow
                group={group}
                index={index}
                language={language}
                key={group.label}
              />
            ))}
          </div>
        </section>

        <section
          className="section section--about"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="section-shell about-layout">
            <div id="about-heading">
              <SectionHeading
                eyebrow={`04 / ${text.sectionLabels.about}`}
                title={text.aboutTitle}
                subtitle={text.aboutSubtitle}
              />
            </div>
            <Reveal className="about-copy">
              <p>{text.aboutBody}</p>
              <div className="focus-card">
                <span>{text.currently}</span>
                <strong>{text.focus}</strong>
              </div>
            </Reveal>
            <Reveal className="education-card" delay={0.08}>
              <span>{text.education}</span>
              <div>
                <p>
                  {language === "km"
                    ? educationTranslationKm.period
                    : education.period}
                </p>
                <h3>
                  {language === "km"
                    ? educationTranslationKm.institution
                    : education.institution}
                </h3>
                <strong>
                  {language === "km"
                    ? educationTranslationKm.wording
                    : education.wording}
                </strong>
                <small>
                  {language === "km"
                    ? educationTranslationKm.field
                    : education.field}
                </small>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          className="section section--contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="contact-grid" aria-hidden="true" />
          <div className="section-shell contact-layout">
            <Reveal>
              <span className="section-index">
                05 / {text.sectionLabels.contact}
              </span>
              <h2 id="contact-heading">{text.contactTitle}</h2>
              <p>{text.contactBody}</p>
            </Reveal>
            <Reveal className="contact-actions" delay={0.08}>
              <a
                className="contact-email"
                href={`mailto:${profile.email}`}
                data-cursor={text.cursor.mail}
              >
                <span>{text.emailMe}</span>
                <strong>{profile.email}</strong>
                <ArrowIcon />
              </a>
              <div>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={text.cursor.open}
                >
                  GitHub <ArrowIcon external />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={text.cursor.open}
                >
                  LinkedIn <ArrowIcon external />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <span>
            © {new Date().getFullYear()} {text.name}
          </span>
          <span>{text.profileLocation}</span>
        </div>
        <p>React / TypeScript / Framer Motion / Vercel</p>
        <a
          href="#main"
          data-cursor={text.cursor.top}
          onClick={(event) => handleSectionNavigation(event, "main")}
        >
          {text.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}

export default App;
