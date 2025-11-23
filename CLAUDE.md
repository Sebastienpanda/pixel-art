# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm start       # Start dev server (ng serve)
pnpm build       # Production build
pnpm test        # Run tests with Vitest
```

## Tech Stack

- **Angular 21** with standalone components
- **Tailwind CSS v4** (via PostCSS)
- **Vitest** for testing
- **pnpm** package manager

## Code Style

- Prettier configured: single quotes, 100 char width, Angular HTML parser
- TypeScript strict mode enabled
- Components use class names without "Component" suffix (e.g., `Pixels`, not `PixelsComponent`)

## Architecture

Single-page pixel art editor. Main component `App` (`src/app/app.ts`) imports `Pixels` component (`src/app/pixel-art/pixels.ts`) which renders the drawing grid.
