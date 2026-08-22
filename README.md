# Say Rithy - Portfolio

A recruiter-focused personal portfolio for Say Rithy, a web developer based in Phnom Penh, Cambodia. The site presents verified professional experience, selected web projects, grouped technical skills, education wording from the current CV, and direct contact links.

## Stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4 build integration
- Framer Motion
- Custom CSS design system and progressive-enhancement interactions

## Local development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npx tsc -b --pretty false
npm run build
npm audit
```

There is currently no automated test suite.

## Project structure

```text
public/                 Static CV, portrait, favicon, robots, and sitemap
src/data/portfolio.ts  Verified portfolio content and supporting types
src/App.tsx             Page structure and progressive interactions
src/App.css             Design system, responsive layout, cursor, and motion
src/index.css           Tailwind entry point
src/main.tsx            React application entry
```

## Interaction and accessibility notes

- The custom cursor is enabled only for precise hover pointers and is disabled when reduced motion is requested.
- Touch and unsupported devices keep their native cursor behavior.
- Skills marquees pause on hover or keyboard focus and become static wrapped lists with reduced motion.
- Core content remains readable when animation is unavailable.
- Navigation, project links, skills, and contact actions have visible keyboard focus states.

See [IMPLEMENTATION_LOG.md](./IMPLEMENTATION_LOG.md) for the audit, decisions, verification record, and remaining recommendations.
