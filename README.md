# Emmanuel Norambuena — Portfolio

Personal portfolio website built with **Astro 6**, **React 19**, **Three.js**, and **Tailwind CSS v4**. Deployed to GitHub Pages.

## Stack

- **Framework**: Astro 6 (islands architecture)
- **UI**: React 19 + TypeScript
- **3D Graphics**: Three.js via @react-three/fiber, @react-three/drei, @react-three/postprocessing
- **Styling**: Tailwind CSS v4 (JIT), theme and base styles in `src/styles/global.css`
- **Icons**: Lucide React (minimal usage) + inline SVGs
- **i18n**: Custom hook with localStorage persistence (ES/EN)
- **Deployment**: GitHub Pages via GitHub Actions

## Quick Start

```bash
# Install dependencies (use pnpm)
pnpm install

# Development server
pnpm dev

# Production build
pnpm build

# Preview production build locally
pnpm preview

# Deploy to GitHub Pages
pnpm deploy
```

> **Note**: This project uses **pnpm** as package manager. Do not use `npm` or `yarn` — they will generate a `package-lock.json` or `yarn.lock` which are ignored.

## Project Structure

```
src/
├── pages/        # One file per page: home, /news, /apps, /radio, /projects/[slug]…
├── layouts/      # Layout.astro: head, navbar and footer
├── components/   # Pieces of the pages: .astro (static) and .jsx (React islands)
│   └── project/  # Pieces of the page of a project
├── data/         # What the site shows: projects, press, talks, radio, skills, logos, contact
├── i18n/         # Texts in Spanish and English, and the chosen language
├── hooks/        # React logic shared between components
├── scripts/      # Browser scripts of the static pieces
├── styles/       # global.css: colors, fonts and base styles of the whole site; portal*.css: install pages
└── utils/        # Small helpers
```

To add a project, a press article, a talk or a song, edit its file in `src/data/`. Texts in both languages are written as `{ es, en }` and shown with `<T es="…" en="…" />`.

## Features

- **3D Hero**: TorusKnot with Bloom + ChromaticAberration post-processing, mouse parallax
- **Interactive Skills**: Animated skill cards with hover/tap reveal, reduced motion support
- **TrustedBy Marquee**: Infinite scrolling logo strip (pause on hover)
- **Experience Timeline**: Vertical timeline with gradient connectors
- **i18n**: Full ES/EN with localStorage persistence, no page reload
- **Accessibility**: Skip link, focus-visible, ARIA labels, reduced motion, semantic HTML
- **Performance**: Astro islands (`client:visible`, `client:idle`), lazy-loaded images, font optimization

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server at `localhost:4321` |
| `pnpm build` | Production build to `./dist` |
| `pnpm preview` | Preview `./dist` locally |
| `pnpm deploy` | Build + deploy to GitHub Pages via `gh-pages` |

## Deployment

Automatic via GitHub Actions on push to `main`:

1. Checkout
2. Setup pnpm 9 + Node 22 (with cache)
3. `pnpm install`
4. `pnpm build`
5. Upload `./dist` artifact
6. Deploy to GitHub Pages

Workflow: `.github/workflows/deploy.yml`

### Live updates

`public/al-dia.js` keeps open pages current: it compares the published date with the one of the open page and reloads in a calm moment (tab hidden or idle for two minutes, nothing playing, no form half filled, no dialog open). Every site on this domain can load it with `<script src="/al-dia.js" async></script>`; add `data-ocupada="selector"` for anything else that must not be interrupted.

## Accessibility

- WCAG 2.1 AA target
- `prefers-reduced-motion` respected globally
- Skip to main content link
- Keyboard navigable
- Screen reader friendly (ARIA labels, live regions for lang changes)

## Performance

- Three.js loaded via `client:idle` (non-blocking)
- Skills3D loaded via `client:visible` (on scroll)
- Images: lazy-loaded, explicit dimensions (CLS prevention)
- Fonts: preconnect + display swap
- Bundle: Tree-shaken, code-split by island

## License

MIT — see [LICENSE](LICENSE)