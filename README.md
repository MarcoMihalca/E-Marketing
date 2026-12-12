# PlayStation Vita — E-Marketing Editorial Showcase

**Site Live:** https://marcomihalca.github.io/E-Marketing/

Site modern de prezentare editorială și comunitară pentru **PlayStation Vita (PCH-1000 OLED & PCH-2000 Slim)**, realizat ca proiect universitar de **E-Marketing**.

## Capturi de ecran

### Hero Editorial (Desktop)
![PlayStation Vita Hero Desktop](docs/screenshots/desktop-hero.png)

### Hardware Explorer & Comparație OLED vs. Slim
![Hardware Explorer și Specificații PS Vita](docs/screenshots/desktop-hardware.png)

### Parteneri de Retail (Altex, eMAG, Flanco, Media Galaxy), Comunitate Social Media & Footer
![Parteneri Retail și Comunitate Social Media](docs/screenshots/desktop-partners-community.png)

### Vizualizare Mobilă
<p align="center">
  <img src="docs/screenshots/mobile-view.png" alt="PlayStation Vita Mobile View" width="380" />
</p>

## Ce include proiectul

- **Design editorial modern (Superpowers + Impeccable):** Alternanță Piano Black OLED (`#0A0C10`), Pearl Alabaster (`#F4F5F8`) și PlayStation Cobalt (`#0050FF`), tipografie `Unbounded` + `Barlow` + `JetBrains Mono` (`tabular-nums`), criticat dual-agent și rafinat pentru accesibilitate WCAG AA.
- **Imagini 100% fără copyright (Domeniu Public):** Fotografii de studio realizate de **Evan-Amos** (Vanamo Online Game Museum / Wikimedia Commons), optimizate și stocate local în `public/images/`.
- **Explorer hardware interactiv:** Comutare cu mouse sau tastatură (`ArrowLeft` / `ArrowRight` / `Home` / `End`) între 4 unghiuri reale + tabel comparativ PCH-1000 vs. PCH-2000.
- **Librărie de jocuri iconice:** Filtrare pe genuri (`Toate`, `RPG`, `Acțiune`, `Indie`) cu anunțuri `aria-live`.
- **Parteneri de retail din România:** Link-uri directe către **Altex**, **eMAG**, **Flanco** și **Media Galaxy**.
- **Comunitate & Social Media:** Integrare **Instagram**, **Facebook** și **TikTok**.
- **Containerizare completă cu Docker:** Multi-stage `Dockerfile` (Node 22 → Nginx 1.27 Alpine) și `docker-compose.yml` pentru rulare locală fără a necesita Node.js pe sistemul gazdă.
- **Deploy automat pe GitHub Pages:** Workflow CI/CD în `.github/workflows/deploy.yml` care rulează testele și publică automat pe push în `main`.

## Rulare cu Docker

### Producție (Nginx pe `http://localhost:8080`)
```bash
docker compose up --build -d
```

### Dezvoltare (Vite HMR pe `http://localhost:5173`)
```bash
docker compose --profile dev up dev
```

### Rulare teste unitare în Docker
```bash
docker build --target dev -t ps-vita-dev .
docker run --rm -v "${PWD}:/app" -v /app/node_modules ps-vita-dev npm test -- --run
```

## Structură și documentație

- [PRODUCT.md](PRODUCT.md) — Contextul produsului și constrângerile campaniei
- [DESIGN.md](DESIGN.md) — Sistemul de design final (culori, tipografie, proveniență)
- [docs/superpowers/specs/](docs/superpowers/specs/) — Documentul de design Superpowers
- [docs/superpowers/plans/](docs/superpowers/plans/) — Planul de implementare Superpowers

## Proveniență media

Fotografiile hardware PS Vita și wordmark-ul sunt din **Domeniul Public (Public Domain)** via Wikimedia Commons ([Evan-Amos](https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.png)).  
*Proiect educațional de E-Marketing. PlayStation și PS Vita sunt mărci înregistrate ale Sony Interactive Entertainment.*
