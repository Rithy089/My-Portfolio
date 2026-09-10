# Portfolio Upgrade Implementation Log

## Audit

### Repository and Git

- Repository: `D:/My Portfolio Website/rithy-portfolio`
- Branch: `main`, tracking `origin/main`
- Initial working tree: clean
- Recent commits were content updates from May 2026.

### Original stack and architecture

- React 19, TypeScript, Vite 7, Tailwind CSS 4, and Framer Motion
- Single-page portfolio with one 875-line `App.tsx`
- Sections: fixed navigation, hero, projects, skills, contact, and footer
- Existing features: English/Khmer switcher, CV download, mobile drawer, scroll reveals, mouse spotlight, and responsive cards
- Assets: `Me.webp`, `CV.pdf`, and starter Vite/React SVGs

### Baseline verification

- ESLint: passed
- TypeScript (`tsc -b`): passed
- Production build: passed
- Tests: no test script or test suite exists
- Initial dependency audit: 10 vulnerabilities (8 high, 2 low), all in development/build dependencies

### Problems discovered

- Generic template presentation and an intentionally blocking 1.5-second loader
- Hero did not prioritize recruiter actions such as work and contact
- No experience, about, or education sections
- Project claims included an unsupported time-savings metric and an outdated custom-domain claim
- ShopEasy was incorrectly described as React/Tailwind despite being a vanilla HTML/CSS/JavaScript project
- The page exposed a phone number that the upgrade brief said not to publish
- Skills were only two small icon-free groups and included technologies without strong current evidence
- SEO had a duplicate viewport tag, generic title, incomplete metadata, Vite favicon, and no canonical, robots, sitemap, or structured data
- Continuous pointer movement updated React state and rerendered the full application
- Motion did not provide a complete reduced-motion strategy
- The README was still the Vite starter document

## External project verification

### Momoco

- Verified preview: `https://momoco-neon.vercel.app/`
- Working visibly: Khmer/English switch, navigation, hero carousel, media/testimonial sections, and social links
- Not currently verified: the product feed remains on a loading state, so the order workflow is not described as currently operational
- Public code supports React, TypeScript, product/order routes, serverless endpoints, Google Apps Script/Sheets handoff, Telegram notifications, and Vercel deployment

### ShopEasy

- Public bilingual product catalog is available
- Product filters, language switching, product cards, and detail behavior are present
- Code is vanilla HTML, CSS, and JavaScript, so it is labeled `Completed demo` rather than a React application

### Projects excluded

- Explicitly excluded abandoned or out-of-scope projects were not carried into the portfolio
- MLBB Top Up: only a minimal one-card scaffold
- Employee repositories: empty or README-only
- Laravel `employ`: framework skeleton without application source
- Bobby Café Studio, Samba Monitoring System, and the non-working Smart Cafe KHQR project remain excluded as requested

## Implementation decisions

- Kept the existing React/Vite architecture and Framer Motion dependency.
- Separated verified content into `src/data/portfolio.ts` instead of embedding claims in UI code.
- Used two verified public case studies plus two clearly labeled private systems; the private entries reproduce only the limited technical details previously published in this portfolio and expose no code or private data.
- Preserved English/Khmer switching for primary navigation and portfolio positioning.
- Added experience and education using the exact status supported by the CV: `Computer Science studies`, 2023-2025. No graduation claim was made.
- Removed the phone number and street address from visible portfolio content.
- Replaced continuous React mouse-state updates with ref-based animation to avoid application rerenders.
- Used code-native project previews instead of fabricated screenshots or unapproved brand imagery.
- Built the marquee with two equal semantic sets so each translation ends on an identical frame; duplicate sets are hidden from assistive technology.

## Files changed

- `src/App.tsx`: new semantic page structure, navigation, project case studies, experience, about, education, contact, cursor, and motion behavior
- `src/App.css`: design system, responsive layouts, project previews, cursor, marquee, focus states, and reduced-motion fallbacks
- `src/data/portfolio.ts`: typed, verified portfolio content
- `index.html`: canonical metadata, Open Graph, Twitter metadata, favicon, and JSON-LD
- `public/favicon.svg`: original code-mark favicon
- `public/robots.txt`: crawler policy and sitemap reference
- `public/sitemap.xml`: canonical homepage entry
- `README.md`: project documentation
- `package-lock.json`: patched build/development dependency versions

## Follow-up interface refinement

- Removed the non-working Smart Cafe KHQR project and its deployment URL from Selected Work.
- Replaced the code-drawn project mockups with compressed screenshots captured from the current Momoco and ShopEasy live previews.
- Reworked Selected Work into a cleaner two-column evidence grid with concise summaries and expandable technical notes.
- Restored the original slate-and-sky-blue color direction across the design system and favicon.
- Added Battambang for Khmer content and made the header and hero name switch between English and Khmer immediately.
- Removed the cursor trail and restored the native cursor over selectable text to prevent the double-cursor bug.
- Follow-up cursor hardening: limited custom-cursor activation to links, buttons, and explicit interactive previews; normal text now always uses the browser cursor with no opacity handoff delay.
- Follow-up Khmer typography: reduced oversized Khmer headings, increased script-appropriate line heights, removed reveal-container clipping, widened the rotating role line, and added mobile-specific sizing.
- Restored a single global desktop crosshair with requestAnimationFrame smoothing; native cursors are suppressed only while enhancement is active, inputs retain appropriate native cursors, and no second trail element is rendered.
- Replaced the crosshair's CSS pseudo-elements with one SVG shape and removed hover expansion and pointer-down scaling, so hover and left-click cannot create an additional crosshair state.
- Internal section navigation now scrolls without leaving URL fragments such as `#work` or `#experience`; existing fragments are cleaned on application startup.

## Private-project and interaction restoration

- Renamed the work heading to `Featured projects` and restored Agent-System Dashboard and Google Sheets ↔ Telegram Automation from the previously deployed portfolio.
- Kept both entries clearly labeled `Private`, omitted public demo/source controls, and removed the unsupported former `15+ hours weekly` claim.
- Added compact system-map visuals so private work is visually represented without using fabricated application screenshots.
- Restored the slate/sky-blue pointer-following background spotlight using refs and the existing animation frame loop, avoiding React mouse-position rerenders.
- Added restrained project motion: public-card accent reveals, screenshot caption lift, private-card light sweeps, lock movement, and staggered system-node pulses.
- The pointer glow is decorative, cannot receive pointer events, and is disabled with the custom cursor for reduced motion or when a precise hover pointer is unavailable.

## Verification record

- Desktop visual review: completed at 1280px preview width
- Mobile visual review: completed with an iPhone 12 Pro viewport
- Responsive DOM checks: completed at 390x844, 768x1024, 1024x768, and 1440x900
- Horizontal overflow: none at any tested viewport
- Marquee set widths: equal for every row; no content gap at the loop boundary
- Cursor state: `VIEW` context and precise-pointer activation verified
- Touch fallback: enforced by `(hover: hover) and (pointer: fine)` capability checks
- Reduced motion: cursor disabled, continuous animations stopped, and skills rendered as a static wrapped grid in CSS
- Keyboard model: native links/buttons, skip link, visible focus styles, Escape-to-close mobile navigation, and focusable skill items
- Mobile navigation: open state, dialog semantics, focus transfer, Escape close, and focus return verified in-browser
- Internal links and resources: all six hash destinations resolved and no failed browser resources were reported

### Final quality gates (August 23, 2026)

- `npm run lint`: passed with no ESLint errors or warnings
- `npx tsc -b --pretty false`: passed with no TypeScript errors
- `npm run test --if-present`: exited successfully; no test script or test suite exists
- `npm run build`: passed with Vite 7.3.6; 429 modules transformed in 953 ms
- Production output: HTML 3.62 kB (1.13 kB gzip), CSS 32.92 kB (8.09 kB gzip), JavaScript 346.18 kB (110.59 kB gzip)
- `npm audit --json`: 0 vulnerabilities across 268 dependencies
- `git diff --check`: passed; Git reports only the repository's existing Windows line-ending normalization notices
- Excluded-project scan: no references found
- Private-contact scan: no phone number, `tel:` link, street address, or date-of-birth text found in the website source
- Momoco URL scan: the only public Momoco destination is `https://momoco-neon.vercel.app/`
- Follow-up browser review: real project screenshots loaded at 1440x900, Khmer/Battambang switching worked, selectable text restored the native cursor, interactive previews retained the `VIEW` cursor, and no mobile horizontal overflow was detected

### Private-project follow-up (August 23, 2026)

- Restored project list: Momoco Website & Business Workflow, ShopEasy Product Catalog, Agent-System Dashboard (Private), and Google Sheets ↔ Telegram Automation (Private)
- Browser DOM check: exactly two private cards, zero links inside either private card, one SVG cursor shape, and one non-interactive pointer glow
- Desktop check: 1280x800, two-column private-project layout, no horizontal overflow, and pointer glow/crosshair transforms updated smoothly through the shared animation loop
- Mobile check: iPhone 12 Pro viewport (390x844), single-column private-project layout and no horizontal overflow
- Internal navigation check: selecting Work scrolled to the section while the URL remained `http://localhost:5173/` with no fragment
- Console check: no application errors during the desktop and mobile reviews
- `npm run lint`: passed
- `npx tsc -b --pretty false`: passed
- `npm run build`: passed; HTML 3.62 kB (1.13 kB gzip), CSS 38.19 kB (8.94 kB gzip), JavaScript 349.03 kB (111.27 kB gzip)
- `npm audit --omit=dev`: 0 vulnerabilities

## Remaining recommendations

- Replace `CV.pdf` with a recruiter-ready version that removes the street address, personal phone number, date of birth, and reference contact details before wider distribution.
- Add automated component/accessibility tests if the portfolio gains forms, routing, or more complex state.
- Fix or redeploy the Smart Cafe KHQR serverless configuration before describing it as completed.
- Restore the Momoco product feed only through the owning company's approved infrastructure; do not expose credentials in frontend code.

## Navigation scroll-state fix

- Replaced intersection-ratio-based navigation tracking with a requestAnimationFrame-throttled scroll marker.
- The old observer could leave Experience active while scrolling upward because the tall Featured Projects section never occupied enough of the observer area to win the ratio comparison.
- The new calculation selects the last section whose top crosses a stable viewport activation line and falls back to Work while the hero is visible.
- Verified the complete downward sequence (`Work → Experience → Skills → About → Contact`) and reverse upward sequence in-browser.
- Verified that scrolling from Experience back into Work selects Work, returning home keeps Work selected, the URL remains fragment-free, and horizontal overflow remains zero.
- `npm run lint`, `npx tsc -b --pretty false`, and `npm run build`: passed.

## Identity, typography, and Khmer localization

- Updated the preferred displayed name and all public metadata from `Rithy Say` to `Say Rithy`; Khmer uses `សយ រិទ្ធី`.
- Applied Battambang as the site-wide typeface, including English text, metadata-style labels, buttons, project cards, and footer content.
- Restored a flag-enhanced language control with inline SVG icons: Cambodia flag + `KH` from English and US flag + `EN` from Khmer. Keeping the icons inside the React bundle avoids both system emoji limitations and stale public-asset server paths.

## BobbyShop project refresh (September 11, 2026)

- Reviewed the current public GitHub repository and Vercel deployment for the former ShopEasy project.
- Updated the featured-project identity to `BobbyShop — 2026 Collection` while preserving its existing public repository and deployment links.
- Rewrote the English and Khmer case-study content to reflect the current six-product catalog, search, brand filtering, sorting, comparison, accessible product dialogs, bilingual interface, Telegram inquiry path, local assets and fonts, and reduced-motion behavior.
- Kept the project accurately labeled as a completed static demo and clarified that displayed prices are manufacturer launch references rather than verified local selling prices.
- Replaced the outdated ShopEasy preview artwork with the supplied BobbyShop 2026 homepage screenshot.
- Live deployment check: HTTP 200; BobbyShop title and branding present; six products rendered; search, filters, sorting, comparison controls, product dialogs, bilingual switching, and inquiry links present; all inspected images loaded; no desktop horizontal overflow.
- Portfolio browser check: updated English and Khmer case-study text rendered correctly; preview image loaded at 1600×1000; no horizontal overflow at 1280×800 or 390×844.
- Asset optimization: cropped the supplied screenshot to the card's 16:10 ratio and compressed it from 966,558 bytes to 62,610 bytes as WebP.
- Verification: `npm run lint`, `npx tsc -b --pretty false`, `npm run build`, and `git diff --check` passed. Production output: HTML 3.65 kB (1.18 kB gzip), CSS 38.55 kB (9.03 kB gzip), JavaScript 366.06 kB (114.90 kB gzip).
- Added Khmer content for public and private project case studies, project states and controls, experience roles and contributions, skill categories, education, profile details, section labels, footer text, cursor labels, and accessibility navigation labels.
- Removed the exit/wait transition around the rotating role so language changes update the name and role together without showing the previous language.
- Updated the browser title immediately for the selected language.
- Browser verification: Battambang loaded and was the computed font on the body, hero heading, project metadata, section labels, and footer; known untranslated interface phrases were absent in Khmer mode.
- Mobile verification at 390x844: the wider flag control fits beside the menu, Khmer hero text remains visible, and horizontal overflow is zero.

## Game projects and hero-photo update (September 11, 2026)

- Inspected the portfolio instructions, typed project data, shared project-card component, current responsive styles, Git status, and existing uncommitted BobbyShop work before editing.
- Reviewed the current BobbyGames repository and live deployment. Added only verified guest-facing behavior: four original Cambodia-inspired games, English/Khmer content, responsive keyboard/pointer/touch controls, themes, favorites, achievements, guest progress, and device-local best scores. The entry explicitly does not claim configured live accounts or global rankings.
- Reviewed the separate Pocket Arcade repository and live deployment. Added its verified 12-game catalog, categories, search, random selection, responsive controls, accessible dialogs, and device-local favorites without conflating it with BobbyGames.
- Added working `Play Now` and `Source Code` links for both projects; all four destinations returned HTTP 200.
- Captured fresh 1600×1000 screenshots from both live homepages and compressed them to WebP: BobbyGames 156,838 bytes and Pocket Arcade 72,184 bytes.
- Reduced the desktop hero profile frame from 350px to 275px (about 21%), including proportional shadow, corner, header, footer, and coordinate spacing adjustments. Tablet and mobile use gentler 300px and 290px caps.
- Browser verification: four public projects rendered without duplicates; screenshots loaded at 16:10; English and Khmer project content rendered; desktop cards used two columns; tablet and mobile cards used one column; no horizontal overflow at 1280×800, 768×1024, or 390×844.
- Existing navigation remained fragment-free and correctly activated Work and Experience after scrolling. Existing dark theme, motion, focusable links, and reduced-motion rules were preserved.
- Verification: `npm run lint`, `npx tsc -b --pretty false`, `npm run build`, and `git diff --check` passed. Production output: HTML 3.65 kB (1.18 kB gzip), CSS 38.58 kB (9.06 kB gzip), JavaScript 375.00 kB (116.98 kB gzip).
