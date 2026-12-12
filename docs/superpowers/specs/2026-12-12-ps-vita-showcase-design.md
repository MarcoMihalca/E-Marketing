# PS Vita E-Marketing Editorial Showcase — Design Document

**Date:** 2026-12-12  
**Project:** E-Marketing (`C:\Users\marco\Documents\Facultate\IV\E-Marketing`)  
**Status:** Approved approach (Vite + React + TypeScript + Tailwind CSS + Docker + GitHub Pages)

## 1. Intent & Why

This project delivers a modern, editorial and community-driven promotional website for the **PlayStation Vita (PS Vita)** for a university E-Marketing course. Instead of simulating an e-commerce store, the site promotes the console's hardware identity and cultural legacy, directs interested buyers to trusted Romanian retail partners (**Altex, eMAG, Flanco, Media Galaxy**), and channels community engagement to **Instagram, Facebook, and TikTok**.

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Present PS Vita with high-craft modern editorial design inspired by Japanese industrial hardware monographs.
- Use 100% **copyright-free / Public Domain** hardware photography (Evan-Amos, Wikimedia Commons), downloaded and bundled locally.
- Feature an interactive **Hardware Explorer** (switching between PCH-1101 OLED Front, PCH-2001 Slim Front, Angled Profile, and Rear Touch Pad) with real technical specifications.
- Feature a **Curated Legacy / Games** editorial showcase highlighting why the platform's library endures.
- Feature a dedicated **Parteneri Oficiali / Retail** section with custom vector marks/icons and direct links to **Altex, eMAG, Flanco, and Media Galaxy**.
- Feature a **Comunitate & Social Media** section and footer links for **Instagram, Facebook, and TikTok** with crisp SVG icons.
- Containerize the entire development, test, and production workflow in **Docker** (`Dockerfile` + `docker-compose.yml`).
- Publish the full source to a public GitHub repository named `E-Marketing` and deploy live via **GitHub Pages**.

### Non-Goals
- No shopping cart, checkout flow, or live retailer price scraping API.
- No backend server or user accounts.
- No third-party CDN hotlinking for product photos.

### Anti-Goals (Failure Conditions)
- Generic "AI gamer landing page" with neon purple/cyan glows, gradient text, eyebrows/kickers above headings, or repetitive 3-card icon grids.
- Copyrighted Sony press renders or broken external image links.
- Unreadable contrast, unstyled browser defaults, or broken mobile layouts.

## 3. Approaches Considered

| Approach | Summary | Trade-off | Verdict |
|---|---|---|---|
| **A. Vite + React + TypeScript + Tailwind CSS + Docker + GitHub Pages** | Modular typed components, fast Vite static bundle, Vitest testing inside Docker, Nginx prod container, automatic GitHub Pages CI deploy. | Requires build step (handled cleanly inside Docker). | **Selected** |
| **B. Plain HTML/CSS/Vanilla JS + Nginx Docker** | Zero build step, raw static files. | Harder to structure modularly, weaker testing and asset optimization. | Rejected |
| **C. Next.js Static Export** | Full React meta-framework. | Overkill for a single editorial showcase; adds unnecessary complexity for GitHub Pages and Docker. | Rejected |

## 4. Architecture & Page Structure

### Information Architecture (Rhythmic Surface Polarity)
1. **Header (`<header>`)**: Sticky translucent Piano Black bar with PS Vita wordmark, 4 concise anchor links (`Hardware`, `Jocuri`, `Parteneri`, `Comunitate`), and a high-contrast Cobalt button (`Unde cumperi`), plus accessible mobile menu.
2. **Hero (`#top`, Piano Black `#0A0C10`)**: Asymmetric two-column editorial spread. Left: `Unbounded` display `<h1>`, concise Romanian lead copy, primary CTA (`Cumpără de la parteneri`), secondary link (`Vezi hardware-ul`). Right: Transparent Public Domain PCH-1101 OLED studio hardware photograph with subtle studio lighting and interactive hotspot specs (`5" OLED`, `Dual Analog`, `Rear Touch`).
3. **Interactive Hardware & Model Comparison (`#hardware`, Pearl Alabaster `#F4F5F8`)**:
   - Interactive angle/model switcher (4 real Public Domain photos: PCH-1101 OLED, PCH-2001 Slim Front, PCH-2001 Profile, PCH-2001 Rear Touch Pad) with smooth animated crossfade/clip transition (authored motion moment).
   - Clean editorial specification table (`tabular-nums` in `JetBrains Mono`) comparing PCH-1000 OLED vs PCH-2000 Slim without cluttered icon-cards.
4. **Editorial Story & Iconic Library (`#jocuri`, Piano Black `#0A0C10`)**:
   - Editorial bento/list of 4 defining PS Vita pillars & iconic genres/titles (Persona 4 Golden, Gravity Rush, Uncharted: Golden Abyss, Tearaway) with filterable genre tabs (`Toate`, `RPG`, `Acțiune`, `Indie`).
5. **Retail Partners (`#parteneri`, Pearl Alabaster `#F4F5F8`)**:
   - Clear editorial message: *"Disponibil prin partenerii noștri de retail din România"*.
   - 4 structured partner rows/tiles for **Altex**, **eMAG**, **Flanco**, and **Media Galaxy** — each with a crisp custom vector monogram/badge, short availability note (consolă, accesorii, carduri, jocuri), and outbound action button (`Vezi pe Altex →`, etc.) with `target="_blank" rel="noopener noreferrer"`.
6. **Community & Social Media (`#comunitate`, PlayStation Cobalt `#0050FF`)**:
   - High-impact drenched Cobalt Blue band inviting visitors to follow the E-Marketing campaign on **Instagram**, **Facebook**, and **TikTok**, with custom SVG brand icons, campaign handles, and direct links.
7. **Footer (`<footer>`, Piano Black `#0A0C10`)**:
   - Navigation anchors, social media icon links, explicit **Public Domain / Wikimedia Commons (Evan-Amos)** photo provenance credits, and clear E-Marketing educational project disclaimer.

### Docker & Deployment Architecture
- `Dockerfile`: Multi-stage build:
  - `base` / `dev`: `node:22-alpine` for running `npm test`, `npm run lint`, `npm run dev`.
  - `build`: compiles production static bundle (`dist/`) with configurable `VITE_BASE_PATH`.
  - `prod`: `nginx:1.27-alpine` serving `/usr/share/nginx/html` with gzip, SPA fallback, and security headers on port 80 (mapped to `8080:80`).
- `docker-compose.yml`: Defines `web` (production Nginx on `http://localhost:8080`) and `dev` (Vite hot-reload on `http://localhost:5173`, profile `dev`).
- `.github/workflows/deploy.yml`: Builds with `VITE_BASE_PATH=/E-Marketing/` and deploys `dist/` to GitHub Pages on push to `main`.

## 5. Quality & Review Strategy
- Unit & component tests with **Vitest + Testing Library** executed inside Docker.
- **Impeccable Critique** (dual-agent Assessment A: Design Director review + Assessment B: technical/DOM/contrast/a11y audit) after initial build, followed by fixing all P0/P1/P2 findings and documenting the final system in `DESIGN.md`.
