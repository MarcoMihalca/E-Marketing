# Design System — PS Vita Editorial Showcase

## Visual World

**Editorial Hardware Monograph** inspired by Sony's 2011–2014 Japanese industrial design language. Alternates rhythmic high-contrast surfaces between Piano Black OLED (`#0A0C10`) and Pearl Alabaster (`#F4F5F8`), anchored by PlayStation Cobalt (`#0050FF`) as the primary action and community surface color.

## Color Tokens

| Token | Hex | Role | Contrast Verified |
|---|---|---|---|
| `--color-obsidian` | `#0A0C10` | Primary dark surface (Hero, Game Library, Footer) | Primary `#F4F5F8` (18.4:1), Secondary `#C2CADB` (11.9:1), Muted `#95A0B8` (7.45:1) |
| `--color-obsidian-soft` | `#131720` | Elevated dark controls & tags | Border `#232A38` |
| `--color-alabaster` | `#F4F5F8` | Editorial reading & partner surface | Primary `#11141C` (16.5:1), Secondary `#4A5266` (7.16:1) |
| `--color-alabaster-card` | `#FFFFFF` | Studio hardware stage & comparison table | Border `#D8DCE6` |
| `--color-cobalt` | `#0050FF` | Primary CTA & drenched Community band | White `#FFFFFF` (5.85:1), Tinted `#EBF1FF` (5.1:1), Focus ring `#FFFFFF` (5.85:1) |
| `--color-cobalt-hover` | `#0040CC` | CTA hover state | White `#FFFFFF` (8.06:1) |

## Typography

- **Display (`Unbounded`):** Geometric industrial headlines with `letter-spacing: -0.03em`, `text-wrap: balance`, and fluid `clamp()` sizing to prevent mobile clipping at 360px.
- **Body (`Barlow`):** Clean, legible Romanian editorial copy constrained to `46ch–65ch` measures.
- **Technical Specs (`JetBrains Mono`):** Used exclusively for real hardware measurements (`960 × 544 px`, `5.0" OLED`, `219 g`, release years, filter counts) with `font-variant-numeric: tabular-nums`.

## Structural Patterns

- **No kickers/eyebrows** above headings; headings carry their own hierarchy.
- **Editorial Ledger (`divide-y`)** used consistently across `GameLibrary`, `RetailPartners`, and `CommunityBand` instead of repetitive boxed icon-card grids.
- **Unified Studio Stage** in `HardwareShowcase`: all 4 Public Domain angles render on pure white with WAI-ARIA `tablist` arrow-key navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`, roving `tabIndex`).
- **Browser Surface Theming:** Custom `#0050FF` text selection, high-contrast `:focus-visible` outlines (Cobalt on light/dark, White on Cobalt), themed scrollbars, and `prefers-reduced-motion` support.

## Asset Provenance

All hardware photography is **Public Domain** (Evan-Amos, Vanamo Online Game Museum via Wikimedia Commons), resized and optimized locally in `public/images/` (from 32.1 MB raw to 1.13 MB web-ready) and resolved via `assetUrl()` for subpath portability (`/` in Docker, `/E-Marketing/` on GitHub Pages).
