# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React 19 + TypeScript + Tailwind CSS v4, containerized in Docker (multi-stage Node 22 build → Nginx Alpine runtime) and deployed as a static site to GitHub Pages via GitHub Actions.

## Users

- **Primary users:** Romanian gamers, portable/retro hardware enthusiasts, and PlayStation fans discovering or revisiting the PlayStation Vita.
- **Secondary users:** University E-Marketing evaluators assessing campaign presentation, product storytelling, partner distribution links, and social media integration.

## Product Purpose

An editorial and community promotional showcase for the **PlayStation Vita** (PS Vita) created for an E-Marketing campaign. Rather than acting as a direct e-commerce checkout, the site builds desire and appreciation for the console's hardware engineering and gaming culture, guides visitors to purchase the console, games, or accessories through major Romanian retail partners (**Altex, eMAG, Flanco, Media Galaxy**), and connects the community across **Instagram, Facebook, and TikTok**.

Success means a visitor immediately grasps why PS Vita remains a landmark portable console, explores its OLED/Slim hardware and iconic library effortlessly, clicks through to a retail partner or follows one of the campaign's social channels, and leaves with a memorable, modern editorial impression.

## Positioning

PlayStation Vita brought console-grade dual analog controls, a 5-inch OLED display, and front/rear touch interaction into a pocketable Japanese industrial chassis—years before modern handheld PCs popularized the category.

## Operating Context

- Viewed on desktop laptops (university presentation, browsing) and mobile phones (arriving from Instagram/TikTok/Facebook campaign links).
- Served locally via Docker (`docker compose up`) and publicly via GitHub Pages (`https://<username>.github.io/E-Marketing/`).
- Romanian language (`lang="ro"`) throughout all user-facing copy, with accurate PlayStation hardware terminology.

## Capabilities and Constraints

- Purely static editorial frontend (no backend database or checkout cart).
- All product photographs must be **copyright-free / Public Domain** (Evan-Amos / Vanamo Online Game Museum on Wikimedia Commons), downloaded and bundled locally in `public/images/` with clear Public Domain credit.
- Must prominently feature Romanian retail partners (**Altex, eMAG, Flanco, Media Galaxy**) with clean custom icons/monograms and direct outbound links (`target="_blank" rel="noopener noreferrer"`).
- Must prominently feature campaign social channels (**Instagram, Facebook, TikTok**) with crisp SVG icons and clear labels.
- Entire toolchain (dev, test, typecheck, build, preview) runs inside Docker containers without requiring Node.js on the host Windows machine.
- Public GitHub repository named `E-Marketing` with automated GitHub Pages deployment.

## Brand Commitments

- **Subject:** PlayStation Vita (PCH-1000 OLED & PCH-2000 Slim).
- **Tone:** Confident, modern Romanian editorial voice—enthusiastic about industrial design and gaming craft, never cheesy or hyperbolic.
- **No fabricated claims:** Do not invent fake prices, fake stock counts, fake customer testimonials, or official Sony corporate affiliation (include a clear educational/fan E-Marketing project note in the footer).

## Evidence on Hand

- Public Domain studio photographs from Wikimedia Commons (Evan-Amos, Vanamo Online Game Museum):
  - `public/images/ps-vita-1101-oled.png` (PCH-1101 OLED front-left transparent cutout)
  - `public/images/ps-vita-2001-front.jpg` (PCH-2001 Slim front-left)
  - `public/images/ps-vita-2001-angle.jpg` (PCH-2001 Slim front-right)
  - `public/images/ps-vita-2001-rear.jpg` (PCH-2001 Slim rear touch pad)
  - `public/images/ps-vita-logo.svg` (PlayStation Vita wordmark, Public Domain)
- Retail partner URLs: `altex.ro`, `emag.ro`, `flanco.ro`, `mediagalaxy.ro`.
- Social media links: campaign placeholder handles for Instagram, Facebook, TikTok (structured in a single config file `src/data/campaign.ts` so they can be swapped in seconds).

## Product Principles

1. **Hardware leads the story:** Real studio photography of the PS Vita carries the visual weight from the first viewport.
2. **Editorial restraint over gamer clichés:** Respect Japanese industrial design precision instead of neon-on-black tropes.
3. **Clear paths to partners and community:** Every visitor is one click away from retail partners or social channels without aggressive popups or dark patterns.
4. **Honest provenance:** Real Public Domain assets, accurate hardware specs, and transparent E-Marketing project attribution.
5. **Accessible and fast everywhere:** Keyboard-navigable, WCAG AA contrast, responsive from 360px mobile to 1440px+ desktop.

## Accessibility & Inclusion

- WCAG 2.1 AA contrast (≥4.5:1 body text, ≥3:1 large text).
- Full keyboard navigation with visible focus rings and skip-to-content link.
- Respects `prefers-reduced-motion` for all transitions and hardware gallery animations.
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and meaningful `alt` text in Romanian.
