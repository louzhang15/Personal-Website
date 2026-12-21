# Personal Website

An earlier version of Louis Zhang's mechanical engineering portfolio, styled as a mission control workbench. The current site is at [louiszhang.app](https://www.louiszhang.app).

## What is in it

- **3D hero.** A blueprint-style assembly built with React Three Fiber that explodes into its parts.
- **Experience Gantt chart** for Tesla, Lockheed Martin and Polytechnique Montréal.
- **Technical brief cards** for each project, styled like classified files.
- **Tech stack radar** covering design, simulation and programming tools.
- **Live log** that prints an event line on load, scroll, hover and click.
- **Decrypt text effect** when switching between English, French and Chinese headings.

## Tech stack

React 18, TypeScript, Vite, Three.js, React Three Fiber and drei.

## Project structure

```
src/
├── App.tsx
├── components/        # HeroAssembly, ExperienceGantt, TechnicalBriefGrid, TechStackRadar, LiveLog and more
└── styles.css
portfolio-export.json  # All portfolio content
portfolio-export.ts    # The same content, typed for React
```

## Getting started

```bash
npm install
npm run dev      # local server
npm run build    # type check and production build
```

To change the content, edit `portfolio-export.json` and mirror the change in `portfolio-export.ts`.
