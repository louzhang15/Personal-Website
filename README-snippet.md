# Portfolio Data Extensions

The app keeps `portfolio-export.json` as the canonical serialized data source and mirrors the same content in `portfolio-export.ts` for typed React consumption.

New exports:
- `masterPrompt`: visual and UX framework for the Mission Control / Engineering Workbench aesthetic.
- `experienceTimeline`: Gantt-ready entries for Tesla, Lockheed Martin, and Polytechnique Montreal.
- `technicalBriefs`: classified project-card metadata, formulas, and interactive flags.
- `liveLog`: event messages for load, scroll, hover, and click feedback.
- `techStackMatrix`: Design, Simulation, and Programming tools for radar/matrix UI.
- `uiRefinements`: grid, flicker, scanline, LaTeX font, translation decrypt, and process-flow settings.

Run locally:

```bash
npm install
npm run dev
```

Validation:

```bash
npm run build
```
