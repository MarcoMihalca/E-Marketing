# PS Vita Editorial Showcase Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build, critique, refine, containerize in Docker, publish to GitHub (`E-Marketing`), and deploy live on GitHub Pages a modern Romanian editorial & community promotional website for the PlayStation Vita using 100% Public Domain imagery.

**Architecture:** Single-page modular React 19 + TypeScript + Tailwind CSS v4 application bundled by Vite. Static assets (Public Domain PS Vita studio photographs from Wikimedia Commons) live in `public/images/`, structured campaign data lives in `src/data/campaign.ts`, and each editorial band is an isolated semantic component. Everything builds, tests, and serves via a multi-stage Docker setup (`node:22-alpine` → `nginx:1.27-alpine`) and deploys automatically to GitHub Pages via GitHub Actions.

**Tech Stack:** Vite 6, React 19, TypeScript 5, Tailwind CSS v4, Vitest, React Testing Library, Docker, Nginx Alpine, GitHub Actions (GitHub Pages).

**Spec:** `docs/superpowers/specs/2026-12-12-ps-vita-showcase-design.md` and `PRODUCT.md`

## Global Constraints

- All user-facing copy must be in natural Romanian (`lang="ro"`).
- All PS Vita photographs must be Public Domain (Evan-Amos, Wikimedia Commons), saved locally in `public/images/`, never hotlinked.
- No kickers/eyebrows above headings, no gradient text, no neon glows, no emoji/unicode icons, no banned fonts (`Inter`, `Space Grotesk`, `Syne`, `DM Sans`, `Outfit`, `Plus Jakarta Sans`).
- Typography: `Unbounded` (display), `Barlow` (body), `JetBrains Mono` (strictly for hardware measurements with `tabular-nums`).
- Must include retail partner links with custom vector icons for **Altex, eMAG, Flanco, Media Galaxy**.
- Must include social media links with custom SVG icons for **Instagram, Facebook, TikTok**.
- Host machine has no local Node.js; all npm/vitest/vite commands run inside Docker (`docker compose` / `docker run`).
- Public GitHub repository named `E-Marketing`, deployed live to GitHub Pages.

## Review Focus

1. **Broken asset paths under GitHub Pages subpath (`/E-Marketing/`):** Images in `public/images/` must resolve via `import.meta.env.BASE_URL` so they work both at `/` (Docker Nginx) and `/E-Marketing/` (GitHub Pages).
2. **External link safety & accessibility:** All retail partner and social links must include `target="_blank"`, `rel="noopener noreferrer"`, and descriptive accessible names.
3. **Keyboard navigation & reduced motion:** Interactive hardware gallery tabs, game genre filters, and mobile navigation menu must be fully keyboard-operable with visible focus rings and respect `prefers-reduced-motion`.
4. **Mobile viewport overflow (360px–390px):** Display headings (`Unbounded`) and hardware spec tables must wrap/scroll cleanly without horizontal page overflow.
5. **Contrast on drenched Cobalt Blue (`#0050FF`) and Piano Black (`#0A0C10`) surfaces:** All body and secondary text must meet WCAG AA (≥4.5:1) using hue-tinted secondary colors rather than dull grays.

---

## File Structure

- `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/index.css` — Project scaffold, font loading, Tailwind v4 theme tokens & browser surface styling.
- `Dockerfile`, `docker-compose.yml`, `nginx.conf`, `.dockerignore`, `.gitignore` — Multi-stage Docker build, dev/prod services, Nginx config.
- `public/images/` — Local Public Domain hardware photography (`ps-vita-1101-oled.png`, `ps-vita-2001-front.jpg`, `ps-vita-2001-angle.jpg`, `ps-vita-2001-rear.jpg`, `ps-vita-logo.svg`).
- `src/data/campaign.ts` — Single source of truth for hardware angles, model specs, curated games, Romanian retail partners, social channels, and Public Domain credits.
- `src/components/Icons.tsx` — Authored consistent-stroke SVG icons (Instagram, Facebook, TikTok, external arrow, menu, close, retailer marks).
- `src/components/Header.tsx` — Sticky navigation bar with accessible mobile drawer.
- `src/components/Hero.tsx` — Asymmetric Piano Black OLED hero with studio hardware showcase.
- `src/components/HardwareShowcase.tsx` — Interactive 4-angle Public Domain gallery + PCH-1000 vs PCH-2000 spec comparison table.
- `src/components/GameLibrary.tsx` — Editorial iconic library section with genre filter tabs.
- `src/components/RetailPartners.tsx` — Romanian retail partners section (Altex, eMAG, Flanco, Media Galaxy).
- `src/components/CommunityBand.tsx` — Drenched Cobalt Blue social media section (Instagram, Facebook, TikTok).
- `src/components/Footer.tsx` — Footer with links, social icons, Public Domain provenance credits, and E-Marketing project note.
- `src/App.tsx`, `src/main.tsx` — Root composition and entry point.
- `src/__tests__/App.test.tsx` — Vitest + Testing Library test suite covering all sections, interactive states, partner/social links, and asset path resolution.
- `.github/workflows/deploy.yml` — Automated GitHub Pages build and deploy workflow.
- `DESIGN.md`, `README.md` — Final design system documentation (written post-build/critique) and project/Docker usage documentation.

---

### Task 1: Project Scaffold, Docker Setup & Public Domain Assets

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/index.css`, `src/main.tsx`
- Create: `Dockerfile`, `docker-compose.yml`, `nginx.conf`, `.dockerignore`, `.gitignore`
- Create: `public/images/ps-vita-1101-oled.png`, `public/images/ps-vita-2001-front.jpg`, `public/images/ps-vita-2001-angle.jpg`, `public/images/ps-vita-2001-rear.jpg`, `public/images/ps-vita-logo.svg`

**Interfaces:**
- Produces: Working Dockerized Vite + React + Tailwind v4 + Vitest environment and verified local Public Domain assets in `public/images/`.

- [ ] **Step 1: Download verified Public Domain PS Vita assets from Wikimedia Commons into `public/images/`**
  Verify every file is non-empty and valid image/SVG bytes.
- [ ] **Step 2: Create Vite + React + TypeScript + Tailwind CSS v4 + Vitest config files (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/index.css`)**
  Configure `base: process.env.VITE_BASE_PATH || '/'` in `vite.config.ts` and theme tokens + custom browser surfaces (`::selection`, scrollbars, focus rings) in `src/index.css`.
- [ ] **Step 3: Create `Dockerfile`, `nginx.conf`, `docker-compose.yml`, `.dockerignore`, `.gitignore`**
  Multi-stage Dockerfile with `dev`, `build`, and `prod` (Nginx Alpine) targets.
- [ ] **Step 4: Verify Docker `dev` image builds and installs dependencies cleanly**
  Run: `docker build --target dev -t ps-vita-dev .`
  Expected: Exit 0, `node_modules` installed inside container.

---

### Task 2: Campaign Data Module, SVG Icons & Unit Tests (TDD)

**Files:**
- Create: `src/data/campaign.ts`
- Create: `src/components/Icons.tsx`
- Create: `src/__tests__/App.test.tsx`

**Interfaces:**
- Produces: `HARDWARE_VIEWS`, `SPEC_ROWS`, `ICONIC_GAMES`, `RETAIL_PARTNERS`, `SOCIAL_CHANNELS`, `MEDIA_CREDITS`, `assetUrl(path: string): string`, and SVG icon components (`InstagramIcon`, `FacebookIcon`, `TikTokIcon`, `ArrowUpRightIcon`, `RetailerBadge`).

- [ ] **Step 1: Write `src/data/campaign.ts` with typed Romanian campaign data and `assetUrl()` helper**
  Include exact Wikimedia Commons Public Domain attributions, real PCH-1000/PCH-2000 specs, 4 retail partners (`Altex`, `eMAG`, `Flanco`, `Media Galaxy`), and 3 social channels (`Instagram`, `Facebook`, `TikTok`).
- [ ] **Step 2: Write `src/components/Icons.tsx` with crisp authored SVG icons**
- [ ] **Step 3: Write failing tests in `src/__tests__/App.test.tsx`**
  Assert:
  - Main hero heading renders in Romanian and displays PS Vita OLED image using `assetUrl`.
  - Hardware view switcher switches between all 4 Public Domain angles (`PCH-1101 OLED`, `PCH-2001 Slim`, `Profil Slim`, `Rear Touch Pad`).
  - Game genre filter buttons filter the iconic library list.
  - All 4 retail partners (`Altex`, `eMAG`, `Flanco`, `Media Galaxy`) render with `target="_blank"` and `rel="noopener noreferrer"`.
  - All 3 social channels (`Instagram`, `Facebook`, `TikTok`) render with accessible links.
  - Footer credits Evan-Amos / Wikimedia Commons Public Domain imagery.
- [ ] **Step 4: Run Vitest in Docker to confirm tests fail before UI components exist**
  Run: `docker run --rm -v "${PWD}:/app" -v /app/node_modules ps-vita-dev npm test -- --run`
  Expected: FAIL (`App` or components not implemented yet).

---

### Task 3: Build All Editorial Showcase Sections

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/Hero.tsx`
- Create: `src/components/HardwareShowcase.tsx`
- Create: `src/components/GameLibrary.tsx`
- Create: `src/components/RetailPartners.tsx`
- Create: `src/components/CommunityBand.tsx`
- Create: `src/components/Footer.tsx`
- Create: `src/App.tsx`

**Interfaces:**
- Consumes: Exports from `src/data/campaign.ts` and `src/components/Icons.tsx`.
- Produces: Complete accessible, responsive editorial PS Vita showcase page.

- [ ] **Step 1: Implement `Header.tsx` and `Hero.tsx`**
  Include skip-to-content link, sticky header with mobile drawer (`aria-expanded`, Esc dismiss), and asymmetric Piano Black OLED hero.
- [ ] **Step 2: Implement `HardwareShowcase.tsx` and `GameLibrary.tsx`**
  Interactive 4-angle Public Domain photo switcher with smooth transition + responsive PCH-1000 vs PCH-2000 comparison table (`tabular-nums`), plus filterable iconic games editorial showcase.
- [ ] **Step 3: Implement `RetailPartners.tsx`, `CommunityBand.tsx`, `Footer.tsx`, and compose `App.tsx`**
  Clean editorial partner rows with custom retailer badges (Altex, eMAG, Flanco, Media Galaxy), drenched Cobalt Blue social section (Instagram, Facebook, TikTok), and transparent Public Domain provenance footer.
- [ ] **Step 4: Run Vitest + TypeScript check + production build inside Docker**
  Run: `docker run --rm -v "${PWD}:/app" -v /app/node_modules ps-vita-dev sh -c "npm test -- --run && npm run build"`
  Expected: All tests PASS, zero TypeScript errors, `dist/` built cleanly.

---

### Task 4: Impeccable Dual-Agent Critique, Fixes & `DESIGN.md`

**Files:**
- Modify: `src/components/*.tsx`, `src/index.css` (based on critique findings)
- Create: `DESIGN.md`

- [ ] **Step 1: Dispatch two isolated parallel subagents (or swarm workers) for Impeccable Critique**
  - **Assessment A (Design Director):** Evaluate design specificity, hierarchy, cognitive load, emotional journey, Nielsen heuristics, and `craft-floor.md` compliance.
  - **Assessment B (Technical & Accessibility Audit):** Inspect markup, contrast ratios, responsive overflow, ARIA attributes, external link security, and `VITE_BASE_PATH` asset resolution.
- [ ] **Step 2: Synthesize critique report and fix every P0/P1/P2 finding**
- [ ] **Step 3: Re-run Vitest + production Docker build (`docker compose build` + HTTP smoke check on Nginx container)**
  Expected: All tests PASS and Nginx serves `200 OK` with all assets intact.
- [ ] **Step 4: Document the built visual system in `DESIGN.md` and write `README.md`**

---

### Task 5: Git Initialization, Public GitHub Repo `E-Marketing` & GitHub Pages Deploy

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`

- [ ] **Step 1: Create `.github/workflows/deploy.yml` for GitHub Pages (`VITE_BASE_PATH=/E-Marketing/`)**
- [ ] **Step 2: Initialize git repository, commit clean history, and create public GitHub repo `E-Marketing` via `gh repo create E-Marketing --public --source=. --remote=origin --push`**
- [ ] **Step 3: Enable GitHub Pages (GitHub Actions source) and verify the workflow run succeeds**
  Run: `gh run list --limit 3` and verify live URL `https://<owner>.github.io/E-Marketing/`.
