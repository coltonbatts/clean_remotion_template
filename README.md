# Clean Remotion Template

Minimal, production-safe TypeScript Remotion template with reusable tokens and four compositions:
- `LowerThird`
- `KineticTitle`
- `LogoBug`
- `Playground` (prop-driven preview)

## Install

```bash
npm install
```

## Run Remotion Studio

```bash
npm run dev
```

## Preview compositions

1. Start Studio with `npm run dev`.
2. Select a composition in the left sidebar.
3. Edit props in the right panel to quickly test variants.

## Render MP4

Render one composition:

```bash
npm run render -- LowerThird out/lower-third.mp4
```

Render all sample compositions:

```bash
npm run render:all
```

## Project structure

- `public/` static images/video for direct reference in compositions
- `src/assets/` TypeScript asset exports/helpers
- `src/design/tokens.ts` font sizes, spacing, durations, easing, core colors
- `src/compositions/` composition components
- `src/Root.tsx` composition registration and default props

## Customization points

- Change text/default props: `src/Root.tsx`
- Change colors/spacing/timing: `src/design/tokens.ts`
- Swap logo or media path exports: `src/assets/index.ts`
- Replace logo file or add media: `public/logo-mark.svg`, `public/*`
