import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Project = {
  title: string;
  oneLiner: string;
  impact: string;
  stack: string[];
  bullets: string[];
  live?: string;
  badge?: "Live" | "Private";
};

type Lang = "en" | "kh";

const TRANSLATIONS = {
  en: {
    available: "Available for work",
    heroTitle: "Hi, I'm",
    heroSub:
      "I transform ideas into production-ready web applications, automation tools, and business systems. From responsive user interfaces to backend integrations and deployment, I focus on building reliable, scalable, and user-friendly solutions.",
    featuredProjects: "Featured Projects",
    projectsSub: "Real production systems and automation tools I've built",
    techSkills: "Technical Skills",
    skillsSub: "Technologies I work with",
    frontend: "Frontend",
    backend: "Backend & Tools",
    getInTouch: "Get In Touch",
    contactSub: "Let's work together",
    emailMe: "Email Me",
    viewLive: "View Live Demo",
    showLess: "Show less",
    viewMore: (n: number) => `View ${n} more projects`,
    footer: "Built with React, Tailwind CSS & Framer Motion",
    live: "Live",
    private: "Private",
    metaTitle: "Say Rithy - IT & Website Developer Portfolio",
    metaDesc: "Professional portfolio of Say Rithy, IT and Website Developer specializing in React, TypeScript, and modern web technologies.",
    metaKeywords: "Say Rithy, Web Developer, IT Developer, React, TypeScript, Portfolio, Cambodia",
  },
  kh: {
    available: "រួចរាល់សម្រាប់ការងារ",
    heroTitle: "សួស្តី, ខ្ញុំឈ្មោះ",
    heroSub:
      "ខ្ញុំបំប្លែងគំនិតទៅជាកម្មវិធីវែប ឧបករណ៍ស្វ័យប្រវត្តិកម្ម និងប្រព័ន្ធអាជីវកម្មដែលអាចប្រើប្រាស់បានពិតប្រាកដ។ ចាប់ពីការរចនា UI ដែលឆ្លើយតបបានល្អ រហូតដល់ការភ្ជាប់ Backend និង Deployment ខ្ញុំផ្តោតលើការបង្កើតដំណោះស្រាយដែលមានស្ថេរភាព អាចពង្រីកបាន និងងាយស្រួលប្រើប្រាស់។",
    featuredProjects: "គម្រោងពិសេស",
    projectsSub: "ប្រព័ន្ធផលិតកម្មពិតប្រាកដ និងឧបករណ៍ស្វ័យប្រវត្តិដែលខ្ញុំបានបង្កើត",
    techSkills: "ជំនាញបច្ចេកទេស",
    skillsSub: "បច្ចេកវិទ្យាដែលខ្ញុំប្រើប្រាស់",
    frontend: "ផ្នែកខាងមុខ",
    backend: "ផ្នែកខាងក្រោយ & ឧបករណ៍",
    getInTouch: "ទាក់ទងមក",
    contactSub: "តោះធ្វើការជាមួយគ្នា",
    emailMe: "ផ្ញើអ៊ីមែល",
    viewLive: "មើលការបង្ហាញផ្ទាល់",
    showLess: "បង្ហាញតិច",
    viewMore: (n: number) => `មើល ${n} គម្រោងទៀត`,
    footer: "បង្កើតដោយ React, Tailwind CSS & Framer Motion",
    live: "ផ្ទាល់",
    private: "ឯកជន",
    metaTitle: "សយ រិទ្ធី - អ្នកអភិវឌ្ឍន៍ IT & គេហទំព័រ",
    metaDesc: "ព័ត៌មានលម្អិតអំពីសយ រិទ្ធី អ្នកអភិវឌ្ឍន៍ IT និងគេហទំព័រ",
    metaKeywords: "សយ រិទ្ធី, អ្នកអភិវឌ្ឍន៍កម្ពុជា, React, TypeScript",
  },
};

const ME = {
  name: "Say Rithy",
  nameKh: "សយ រិទ្ធី",
  location: "Phnom Penh, Cambodia",
  locationKh: "ភ្នំពេញ, កម្ពុជា",
  title: { en: "IT & Website Developer", kh: "អ្នកអភិវឌ្ឍន៍ IT & គេហទំព័រ" },
  email: "sayrithy089@gmail.com",
  phone: "+855 (0)71 393 5400",
  github: "https://github.com/Rithy089",
  linkedin: "https://www.linkedin.com/in/rithy-say-a59aa32a0/",
  cvUrl: "/CV.pdf",
};

// Static projects data
const PROJECTS_DATA: Project[] = [
  {
    title: "Momoco Website",
    oneLiner: "Brand website + real deployment",
    impact: "Production-ready website with responsive UI and clean architecture.",
    stack: ["React", "Vite", "Tailwind"],
    bullets: [
      "Mobile-first responsive design",
      "Performance optimized with lazy loading",
      "Real domain deployment & SSL",
    ],
    live: "https://momoco-neon.vercel.app/",
    badge: "Live",
  },
  {
    title: "Shop Easy",
    oneLiner: "E-commerce UI demo",
    impact: "Modern UI system with reusable components and smooth animations.",
    stack: ["React", "Vite", "Tailwind"],
    bullets: [
      "Clean card system with hover effects",
      "Fast build pipeline & hot reload",
      "Responsive layout across all devices",
    ],
    live: "https://shop-easy-red.vercel.app/",
    badge: "Live",
  },
  {
    title: "Agent-System Dashboard",
    oneLiner: "Roles + commissions system",
    impact: "Secure internal system with role-based architecture.",
    stack: ["React", "TypeScript", "Supabase"],
    bullets: [
      "Role-based access control (RBAC)",
      "Server-side security rules enforced",
      "Automated commission tracking",
    ],
    badge: "Private",
  },
  {
    title: "Google Sheets ↔ Telegram Automation",
    oneLiner: "Workflow automation system",
    impact: "Automated notifications and queue processing system saving 15+ hours weekly.",
    stack: ["Apps Script", "Telegram API", "Node.js"],
    bullets: [
      "Queue system with retry handling",
      "Real-time notifications & alerts",
      "Daily automated reports",
    ],
    badge: "Private",
  },
];

function cn(...a: Array<string | false | null | undefined>) {
  return a.filter(Boolean).join(" ");
}

/* ================= LOADING SCREEN ================= */
function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-6"
      >
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl flex items-center justify-center shadow-xl"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-white font-bold text-2xl">SR</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-100 font-semibold text-lg tracking-wide"
        >
          Say Rithy
        </motion.p>

        <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-sky-500 to-sky-700 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ================= UI ================= */

const Pill = React.memo(({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "dark" }) => {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium transition-all sm:px-3",
        variant === "dark"
          ? "bg-slate-800 text-slate-200 border border-slate-700"
          : "bg-sky-900/30 text-sky-300 border border-sky-800"
      )}
    >
      {children}
    </motion.span>
  );
});

const Button = React.memo(({
  href,
  children,
  variant = "primary",
  fullWidth = false,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  fullWidth?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900 sm:px-5 sm:py-2.5";

  const styles = {
    primary: "bg-sky-600 text-white hover:bg-sky-700 shadow-md hover:shadow-lg",
    ghost: "border border-sky-800 bg-slate-900/80 text-sky-300 hover:bg-slate-800 backdrop-blur-sm",
    outline: "border-2 border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-600 hover:bg-slate-800",
  }[variant];

  return (
    <motion.a
      href={href}
      onClick={onClick}
      target={href.startsWith("#") ? "_self" : "_blank"}
      rel={href.startsWith("#") ? undefined : "noopener noreferrer"}
      className={cn(base, styles, fullWidth && "w-full")}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.a>
  );
});

const Card = React.memo(({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className={cn(
        "rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm p-5 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-6",
        className
      )}
    >
      {children}
    </motion.div>
  );
});

const Section = React.memo(({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => {
  return (
    <section id={id} className="py-12 scroll-mt-20 sm:py-16 sm:scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-2 h-1 w-12 bg-gradient-to-r from-sky-400 to-sky-600 rounded-full mx-auto sm:mt-3"
            />
          )}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="mt-3 text-base text-slate-400 max-w-2xl mx-auto sm:mt-4 sm:text-lg"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
        <div>{children}</div>
      </div>
    </section>
  );
});

/* ================= SEO Component ================= */
function SEO({ lang, title, description, keywords }: { lang: Lang; title: string; description: string; keywords: string }) {
  useEffect(() => {
    document.title = title;
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = description;
      document.head.appendChild(meta);
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute("content", keywords);
    } else {
      const meta = document.createElement("meta");
      meta.name = "keywords";
      meta.content = keywords;
      document.head.appendChild(meta);
    }
    
    document.documentElement.lang = lang === "en" ? "en" : "km";
  }, [title, description, keywords, lang]);

  return null;
}

/* ================= App ================= */

export default function App() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [lang, setLang] = useState<Lang>("en");
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const t = TRANSLATIONS[lang];
  const projects = PROJECTS_DATA;
  const displayedProjects = showAllProjects ? projects : projects.slice(0, 2);

  // Force dark mode on mount
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  // Throttle scroll handler
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY < lastScrollY || currentScrollY < 10) {
            setIsNavVisible(true);
          } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsNavVisible(false);
          }
          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Throttle mouse move
  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setMousePosition({ x: e.clientX, y: e.clientY });
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#projects", label: { en: "Projects", kh: "គម្រោង" }, id: "projects" },
    { href: "#skills", label: { en: "Skills", kh: "ជំនាញ" }, id: "skills" },
    { href: "#contact", label: { en: "Contact", kh: "ទំនាក់ទំនង" }, id: "contact" },
  ];

  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    smoothScrollTo(id);
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  return (
    <>
      <SEO 
        lang={lang}
        title={t.metaTitle}
        description={t.metaDesc}
        keywords={t.metaKeywords}
      />

      <link rel="preconnect" href="https://cdn.jsdelivr.net" />
      
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 font-sans overflow-x-hidden">
        {/* Spotlight Effect */}
        <div
          className="fixed inset-0 pointer-events-none z-30 hidden lg:block"
          style={{
            background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(14, 165, 233, 0.1), transparent 80%)`,
          }}
        />

        {/* HEADER */}
        <header
          className={`fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 shadow-sm transition-transform duration-300 ${
            isNavVisible ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            <div
              className="flex items-center gap-2 sm:gap-3 cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-sky-500 to-sky-700 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md transition-transform duration-300 hover:rotate-180">
                <span className="text-white font-bold text-base sm:text-lg">SR</span>
              </div>
              <div>
                <div className="font-bold text-slate-100 text-sm sm:text-lg">
                  {lang === "kh" ? ME.nameKh : ME.name}
                </div>
                <div className="text-[10px] sm:text-xs text-slate-400 hidden sm:block">{ME.title[lang]}</div>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors relative z-50"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            <nav className="hidden sm:flex gap-2 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 border border-sky-800 bg-slate-900/80 text-sky-400 hover:bg-slate-800 backdrop-blur-sm"
                >
                  {link.label[lang]}
                </a>
              ))}
              <Button href={ME.cvUrl} variant="outline">📄 CV</Button>

              <button
                onClick={() => setLang(lang === "en" ? "kh" : "en")}
                className="px-3 py-2 rounded-xl border-2 border-slate-700 bg-slate-900 text-slate-200 text-sm font-medium transition-all duration-200 flex items-center gap-2 hover:border-sky-600 hover:bg-slate-800"
                aria-label="Toggle language"
              >
                {lang === "en" ? (
                  <>
                    <img 
                      src="https://cdn.jsdelivr.net/npm/country-flag-icons@1.5.7/3x2/KH.svg" 
                      alt="Cambodia flag" 
                      className="w-5 h-4 object-cover rounded-sm"
                      loading="lazy"
                    />
                    <span>ខ្មែរ</span>
                  </>
                ) : (
                  <>
                    <img 
                      src="https://cdn.jsdelivr.net/npm/country-flag-icons@1.5.7/3x2/GB.svg" 
                      alt="UK flag" 
                      className="w-5 h-4 object-cover rounded-sm"
                      loading="lazy"
                    />
                    <span>EN</span>
                  </>
                )}
              </button>
            </nav>
          </div>
        </header>

        <div className="h-16 sm:h-20"></div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/50 z-40 sm:hidden"
                onClick={() => setMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 h-full w-64 bg-slate-900 shadow-2xl z-40 sm:hidden"
              >
                <div className="flex flex-col pt-20 pb-6 px-5 h-full">
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="absolute top-4 right-4 p-2 rounded-lg hover:bg-slate-800 transition-colors"
                    aria-label="Close menu"
                  >
                    <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <div className="mb-6 pb-4 border-b border-slate-800">
                    <div className="font-semibold text-slate-100">
                      {lang === "kh" ? ME.nameKh : ME.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{ME.title[lang]}</div>
                    <div className="text-xs text-slate-400 mt-2">
                      {lang === "kh" ? ME.locationKh : ME.location}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 flex-1">
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.id)}
                        className="px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors font-medium"
                      >
                        {link.label[lang]}
                      </a>
                    ))}
                    <hr className="my-2 border-slate-800" />
                    <a
                      href={ME.cvUrl}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 text-slate-300 hover:bg-slate-800 rounded-lg transition-colors font-medium"
                    >
                      📄 CV
                    </a>
                    <a
                      href={`mailto:${ME.email}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="mt-2 px-4 py-3 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors text-center font-medium"
                    >
                      {t.emailMe}
                    </a>

                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => setLang(lang === "en" ? "kh" : "en")}
                        className="flex-1 px-3 py-2 rounded-lg border border-slate-700 text-slate-300 text-sm transition-colors flex items-center justify-center gap-2 hover:bg-slate-800"
                      >
                        {lang === "en" ? (
                          <>
                            <img 
                              src="https://cdn.jsdelivr.net/npm/country-flag-icons@1.5.7/3x2/KH.svg" 
                              alt="Cambodia flag" 
                              className="w-5 h-4 object-cover rounded-sm"
                              loading="lazy"
                            />
                            <span>ខ្មែរ</span>
                          </>
                        ) : (
                          <>
                            <img 
                              src="https://cdn.jsdelivr.net/npm/country-flag-icons@1.5.7/3x2/GB.svg" 
                              alt="UK flag" 
                              className="w-5 h-4 object-cover rounded-sm"
                              loading="lazy"
                            />
                            <span>EN</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 mt-auto border-t border-slate-800">
                    <div className="flex justify-center gap-4">
                      <a href={ME.github} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-sky-600 transition-colors" aria-label="GitHub">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                      <a href={ME.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-400 hover:text-sky-600 transition-colors" aria-label="LinkedIn">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.222 0 22.225 0z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* HERO Section */}
        <section className="relative overflow-hidden py-12 sm:py-20 px-4">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-sky-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 will-change-transform" />
            <div className="absolute top-40 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 will-change-transform" />
          </div>

          <div className="max-w-4xl mx-auto flex flex-col-reverse sm:flex-row items-center justify-between gap-8 sm:gap-12">
            <div className="flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 bg-slate-800 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-4 sm:mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-xs sm:text-sm text-slate-300">{t.available}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                {t.heroTitle}{" "}
                {lang === "kh" ? (
                  <span className="inline-flex flex-wrap items-baseline gap-x-2 justify-center sm:justify-start">
                    <span className="font-khmer text-2xl sm:text-3xl md:text-4xl tracking-normal text-slate-100">
                      {ME.nameKh}
                    </span>
                  </span>
                ) : (
                  <span className="bg-gradient-to-r from-sky-400 to-sky-600 bg-clip-text text-transparent">
                    {ME.name}
                  </span>
                )}
              </h1>

              <p className="mt-1 sm:mt-2 text-base sm:text-xl font-semibold text-slate-400">
                {ME.title[lang]}
              </p>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
                {t.heroSub}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4">
                <Button href={ME.github} variant="outline">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </Button>
                <Button href={ME.linkedin}>
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.222 0 22.225 0z" />
                  </svg>
                  LinkedIn
                </Button>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-center gap-3">
              <div className="relative group">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 blur-sm opacity-30 scale-105" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <img
                  src="/Me.webp"
                  alt={ME.name}
                  className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-slate-800 shadow-xl transition-transform duration-300 group-hover:scale-105"
                  width="160"
                  height="160"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="text-center">
                <p className="text-xs sm:text-sm font-semibold text-slate-300">
                  {lang === "kh" ? ME.nameKh : ME.name}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 flex items-center justify-center gap-1 mt-0.5">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {lang === "kh" ? ME.locationKh : ME.location}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <Section id="projects" title={t.featuredProjects} subtitle={t.projectsSub}>
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            {displayedProjects.map((p) => (
              <Card key={p.title} className="flex flex-col h-full">
                <div className="flex justify-between items-start mb-2 sm:mb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100">{p.title}</h3>
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:py-1 rounded-full shrink-0 ml-2",
                      p.badge === "Live"
                        ? "bg-green-900/30 text-green-400 border border-green-800"
                        : "bg-amber-900/30 text-amber-400 border border-amber-800"
                    )}
                  >
                    {p.badge === "Live" ? t.live : t.private}
                  </span>
                </div>
                <p className="text-sky-400 font-medium text-xs sm:text-sm mb-2">{p.oneLiner}</p>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">{p.impact}</p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {p.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>
                <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6 grow">
                  {p.bullets.map((b) => (
                    <li key={b} className="text-xs sm:text-sm text-slate-400 flex items-start gap-1.5 sm:gap-2">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="flex-1">{b}</span>
                    </li>
                  ))}
                </ul>
                {p.live && (
                  <Button href={p.live} variant="outline" fullWidth>
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {t.viewLive}
                  </Button>
                )}
              </Card>
            ))}
          </div>

          {projects.length > 2 && (
            <div className="text-center mt-8 sm:mt-10">
              <button
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="inline-flex items-center gap-2 text-sm sm:text-base text-sky-400 hover:text-sky-300 font-medium transition-colors"
              >
                {showAllProjects ? t.showLess : t.viewMore(projects.length - 2)}
                <svg
                  style={{ transform: `rotate(${showAllProjects ? 180 : 0}deg)`, transition: "transform 0.3s" }}
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}
        </Section>

        {/* SKILLS */}
        <Section id="skills" title={t.techSkills} subtitle={t.skillsSub}>
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800">
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-slate-100">{t.frontend}</h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {["React", "TypeScript", "Tailwind CSS", "Vite", "Next.js", "HTML5/CSS3"].map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </Card>
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800">
              <h3 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 text-slate-100">{t.backend}</h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {["Supabase", "PostgreSQL", "Node.js", "Telegram API", "Apps Script", "Git"].map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </Card>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" title={t.getInTouch} subtitle={t.contactSub}>
          <div className="max-w-2xl mx-auto px-2 sm:px-0">
            <Card className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-sky-500 to-sky-700 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2 text-slate-100">
                {lang === "kh" ? ME.nameKh : ME.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-4 sm:mb-6">
                {ME.title[lang]} • {lang === "kh" ? ME.locationKh : ME.location}
              </p>
              <div className="space-y-2 sm:space-y-3 text-left bg-slate-800/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3 text-slate-300 text-sm sm:text-base">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-sky-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href={`mailto:${ME.email}`} className="hover:text-sky-400 transition truncate">{ME.email}</a>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-slate-300 text-sm sm:text-base">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-sky-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${ME.phone}`} className="hover:text-sky-400 transition">{ME.phone}</a>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                <Button href={ME.github} variant="outline">GitHub</Button>
                <Button href={ME.linkedin} variant="outline">LinkedIn</Button>
                <Button href={`mailto:${ME.email}`}>{t.emailMe}</Button>
              </div>
            </Card>
          </div>
        </Section>

        {/* FOOTER */}
        <footer className="text-center py-8 sm:py-12 text-xs sm:text-sm text-slate-400 border-t border-slate-800 px-4">
          <p>© {new Date().getFullYear()} {lang === "kh" ? ME.nameKh : ME.name}. {t.footer}</p>
        </footer>
      </div>
    </>
  );
}