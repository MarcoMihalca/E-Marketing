# PlayStation Vita — E-Marketing Editorial Showcase

> Proiect universitar de **E-Marketing** — site editorial și comunitar pentru promovarea consolei portabile **PlayStation Vita** (PCH-1000 OLED & PCH-2000 Slim), cu parteneri de retail din România, canale social media, containerizare Docker și asistent AI integrat (**Google Gemini 3.5 Flash Lite**).

**Demo static (GitHub Pages):** https://marcomihalca.github.io/E-Marketing/  
**Repository:** https://github.com/MarcoMihalca/E-Marketing

![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Multi--stage-2496ED?style=flat-square&logo=docker&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Gemini-3.5_Flash_Lite-0050FF?style=flat-square)
![Vitest](https://img.shields.io/badge/Tests-9%2F9_passing-16A34A?style=flat-square&logo=vitest&logoColor=white)

> **Transparență AI:** Acest website — de la planificarea și arhitectura informației până la **generarea codului, design, stilizarea vizuală, auditul de accesibilitate, teste și materialele de prezentare** — a fost creat și rafinat cu ajutorul **inteligenței artificiale (AI)**. Detaliile complete sunt prezentate în secțiunea [Utilizarea AI în proiect](#utilizarea-ai-în-proiect).

---

## Cuprins

- [Prezentarea proiectului](#prezentarea-proiectului)
- [Capturi de ecran](#capturi-de-ecran)
- [Utilizarea AI în proiect](#utilizarea-ai-în-proiect)
- [Funcționalități principale](#funcționalități-principale)
- [Tehnologii utilizate](#tehnologii-utilizate)
- [Rulare locală și cu Docker](#rulare-locală-și-cu-docker)
- [Deployment (Render & GitHub Pages)](#deployment-render--github-pages)
- [Testare](#testare)
- [Structura proiectului](#structura-proiectului)
- [Documentație și livrabile](#documentație-și-livrabile)
- [Securitate și confidențialitatea cheilor API](#securitate-și-confidențialitatea-cheilor-api)
- [Proveniență media și mențiuni legale](#proveniență-media-și-mențiuni-legale)

---

## Prezentarea proiectului

Acest site este o campanie **pur editorială și comunitară** (nu un magazin online direct). Scopul său este să pună în valoare designul industrial și moștenirea gaming a consolei **PlayStation Vita**, să ofere comparații tehnice oneste între generațiile **PCH-1000 (OLED)** și **PCH-2000 (Slim)**, să direcționeze vizitatorii către **partenerii de retail din România** (**Altex**, **eMAG**, **Flanco**, **Media Galaxy**) și să reunească comunitatea pe **Instagram**, **Facebook** și **TikTok**.

Nu sunt folosite prețuri inventate, stocuri fictive sau pretenții de afiliere oficială cu Sony Interactive Entertainment.

---

## Capturi de ecran

### Hero Editorial (Desktop — `1440×960`)
![PlayStation Vita Hero Desktop](docs/screenshots/desktop-hero.png)

### Explorer Hardware & Comparație OLED vs. Slim
![Hardware Explorer și Specificații PS Vita](docs/screenshots/desktop-hardware.png)

### Parteneri de Retail (Altex, eMAG, Flanco, Media Galaxy), Comunitate Social Media & Footer
![Parteneri Retail și Comunitate Social Media](docs/screenshots/desktop-partners-community.png)

### Vizualizare Mobilă
<p align="center">
  <img src="docs/screenshots/mobile-view.png" alt="PlayStation Vita Mobile View" width="380" />
</p>

---

## Utilizarea AI în proiect

Inteligența artificială a avut un rol activ în două zone distincte ale acestui proiect, sub direcția, cerințele și validarea autorului ([@MarcoMihalca](https://github.com/MarcoMihalca)):

### 1. AI pentru crearea, designul și stilizarea website-ului

Site-ul a fost construit folosind un flux de lucru asistat de AI (Google DeepMind / **Antigravity**, împreună cu metodologiile **Superpowers** pentru planificare structurată și **Impeccable** pentru design și critică UX/UI):

- **Planificare și arhitectură:** formularea specificației de produs ([PRODUCT.md](PRODUCT.md)), a brief-ului de interfață ([.impeccable/surfaces/index.md](.impeccable/surfaces/index.md)), a documentului de design și a planului de implementare pas cu pas.
- **Design și stilizare vizuală:** generarea sistemului de design ([DESIGN.md](DESIGN.md)) și a codului **Tailwind CSS v4** — alternanța editorială între **Piano Black OLED (`#0A0C10`)**, **Pearl Alabaster (`#F4F5F8`)** și **PlayStation Cobalt (`#0050FF`)**, tipografia **Unbounded** / **Barlow** / **JetBrains Mono** (`tabular-nums`), efectele de tranziție compatibile cu `prefers-reduced-motion`, stilizarea elementelor de browser (`::selection`, scrollbar, `:focus-visible`) și iconițele vectoriale SVG.
- **Critică și rafinare asistată de AI (dual-agent):** două audituri independente generate de AI — *Design Director* (specificitate editorială, ierarhie, încărcare cognitivă, euristici Nielsen) și *Audit Tehnic & Accesibilitate* (contrast WCAG 2.1 AA, navigare WAI-ARIA cu tastatura, optimizare imagini, risc CLS, responsive la `360px`, securitate antete HTTP). Toate constatările prioritare au fost corectate ulterior în cod.
- **Implementare, teste și DevOps:** scrierea componentelor React + TypeScript, a serverului proxy Node.js, a suitei de teste Vitest + Testing Library, a configurărilor Docker / GitHub Actions și redactarea prezentării `.pptx` și a documentației `.docx` *(scripturile de generare sunt păstrate exclusiv local și excluse din repository prin `.gitignore`)*.
- **Verificarea și revizuirea:** deciziile de produs, direcția editorială, selecția modelelor AI, structurarea pe branch-uri Git și deployment-ul au fost ghidate și validate de autor.

### 2. AI integrat în aplicația live (Asistent Editorial Gemini)

Pe lângă utilizarea AI în dezvoltare și stilizare, site-ul include și un **asistent conversațional live** (`Întreabă AI` — [`src/components/VitaAssistant.tsx`](src/components/VitaAssistant.tsx)):

- **Model:** **Google Gemini (`gemini-3.5-flash-lite`)**, apelat exclusiv printr-un backend proxy Node.js (`POST /api/chat` în [`server/index.mjs`](server/index.mjs)).
- **Comportament și limite ([`server/systemPrompt.mjs`](server/systemPrompt.mjs)):** răspunde concis în limba română, compară modelele PCH-1000 și PCH-2000, recomandă jocuri din librăria PS Vita și redirecționează spre partenerii din România și canalele sociale; refuză să inventeze prețuri/stocuri, să încurajeze pirateria sau să pretindă afiliere oficială Sony.
- **Disponibilitate:** activ atunci când aplicația rulează prin serverul Docker / **Render Web Service** (cu `GEMINI_API_KEY` setat). Pe găzduirea pur statică **GitHub Pages**, interfața afișează un mesaj clar că endpoint-ul serverului AI nu este disponibil.

---

## Funcționalități principale

- **Hero editorial asimetric:** fotografie reală PS Vita PCH-1101 OLED (Domeniu Public) cu iluminare de studio subtilă, KPI-uri hardware și CTA clar către parteneri.
- **Explorer hardware interactiv:** comutare între **4 unghiuri și modele reale** (`PCH-1101 OLED`, `PCH-2001 Slim`, `Ergonomie Dual-Stick`, `Rear Touch Pad`), cu suport complet pentru tastatură (`ArrowLeft`, `ArrowRight`, `Home`, `End`, roving `tabIndex`) și tabel comparativ **OLED vs. Slim**.
- **Librărie de jocuri iconice:** 6 titluri reprezentative (*Persona 4 Golden*, *Gravity Rush*, *Uncharted: Golden Abyss*, *Tearaway*, *Ys VIII: Lacrimosa of Dana*, *Hotline Miami*) cu filtrare pe genuri (`Toate`, `RPG`, `Acțiune`, `Indie`) și anunțuri `aria-live` pentru screen readere.
- **Parteneri de retail din România:** secțiune dedicată pentru **Altex**, **eMAG**, **Flanco** și **Media Galaxy**, cu badge-uri vectoriale proprii și link-uri externe securizate (`target="_blank" rel="noopener noreferrer"`).
- **Comunitate & Social Media:** secțiune de impact pe fundal PlayStation Cobalt + link-uri în footer pentru **Instagram**, **Facebook** și **TikTok**.
- **Asistent AI securizat:** chat plutitor accesibil (cu `Escape` pentru închidere și restaurare focus), sugestii rapide de întrebări și protecție rate-limit (`25 cereri/minut` per IP).
- **Performanță & accesibilitate:** imagini optimizate local de la **32,1 MB → 1,13 MB** (-96,5%), dimensiuni explicite anti-CLS, skip-link, contrast WCAG 2.1 AA (inclusiv inel de focus alb `5,85:1` pe fundalul Cobalt), responsive de la `360px` la desktop.

---

## Tehnologii utilizate

| Strat | Tehnologii |
| --- | --- |
| **Frontend** | React 19, TypeScript 5, Tailwind CSS v4, Vite 6 |
| **Backend proxy (AI & static)** | Node.js 22 (`node:http`, zero dependențe suplimentare), API Google Gemini (`gemini-3.5-flash-lite`) |
| **Testare** | Vitest 3, React Testing Library, `@testing-library/jest-dom`, jsdom |
| **Containerizare** | Docker (multi-stage `node:22-alpine`), Docker Compose |
| **CI/CD & Hosting** | GitHub Actions, GitHub Pages (build static), Render Web Service (Docker + AI) |
| **Tipografie** | Google Fonts: `Unbounded` (display), `Barlow` (body), `JetBrains Mono` (specificații tehnice) |

---

## Rulare locală și cu Docker

Nu este nevoie să ai Node.js instalat pe sistemul gazdă — build-ul, testele și serverul rulează direct în Docker.

### Producție (site + asistent AI pe `http://localhost:8080`)

1. Copiază fișierul de exemplu și completează cheia ta Google Gemini API:
   ```bash
   cp .env.example .env
   ```
   *(În Windows PowerShell: `Copy-Item .env.example .env`)*

   Variabile din [`.env.example`](.env.example):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   PORT=8080
   ```

2. Construiește și pornește containerul:
   ```bash
   docker compose up --build -d
   ```

3. Verifică starea serverului:
   - Site: http://localhost:8080
   - Healthcheck API: http://localhost:8080/api/health *(returnează `{"ok":true,"aiConfigured":true}` când cheia este setată)*

4. Oprire:
   ```bash
   docker compose down
   ```

### Dezvoltare (Vite HMR pe `http://localhost:5173`)

```bash
docker compose --profile dev up dev
```

*(Serverul Vite are proxy configurat pentru `/api` către `http://localhost:8080` — vezi [`vite.config.ts`](vite.config.ts).)*

---

## Deployment (Render & GitHub Pages)

### 1. Render — Web Service cu Docker *(recomandat pentru AI activ)*

1. În Render Dashboard alege **New + → Web Service** și conectează repository-ul `MarcoMihalca/E-Marketing` (branch `main`).
2. Selectează runtime **Docker** (folosește automat [`Dockerfile`](Dockerfile), care servește atât `dist/`, cât și `POST /api/chat`).
3. În **Environment Variables**, adaugă:
   - `GEMINI_API_KEY` — cheia ta Google Gemini API
   - `GEMINI_MODEL` — `gemini-3.5-flash-lite`
4. Render va porni automat serverul pe portul furnizat prin `PORT`.

### 2. GitHub Pages — găzduire statică automată

Workflow-ul [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) rulează automat la fiecare `push` în `main`:
- instalează dependențele (`npm install`),
- execută testele unitare (`npm test -- --run`),
- compilează aplicația cu `VITE_BASE_PATH=/E-Marketing/`,
- publică rezultatul (`dist/`) pe **GitHub Pages** (`https://marcomihalca.github.io/E-Marketing/`).

> **Notă:** GitHub Pages servește doar fișiere statice, deci endpoint-ul `/api/chat` este activ doar pe serverul Docker local sau pe **Render Web Service**.

---

## Testare

Suita de teste din [`src/__tests__/App.test.tsx`](src/__tests__/App.test.tsx) acoperă **9 scenarii** (rezolvare `BASE_URL`, hero și imagine OLED, navigare tab-uri hardware cu mouse și săgeți, filtrare jocuri cu anunț `aria-live`, restaurare focus la `Escape` în meniul mobil și în drawer-ul AI, link-uri externe sigure pentru parteneri și rețele sociale, atribuiri Domeniu Public).

Rulează testele în Docker:

```bash
docker build --target dev -t ps-vita-dev .
docker run --rm -v "${PWD}:/app" -v /app/node_modules ps-vita-dev npm test -- --run
```

---

## Structura proiectului

```text
E-Marketing/
├── .github/workflows/deploy.yml          # CI/CD GitHub Pages (teste + build + deploy)
├── .impeccable/surfaces/index.md         # Brief de suprafață Impeccable (mod Persuade/Experience)
├── docs/
│   ├── screenshots/                      # Capturi de ecran desktop și mobil pentru README
│   └── superpowers/
│       ├── specs/                        # Design spec (Superpowers)
│       └── plans/                        # Plan de implementare (Superpowers)
├── public/
│   ├── favicon.svg                       # Favicon SVG personalizat PS Vita
│   └── images/                           # Fotografii hardware Domeniu Public (optimizate local)
├── server/
│   ├── index.mjs                         # Server Node.js static + proxy securizat /api/chat
│   └── systemPrompt.mjs                  # Instrucțiuni de comportament și guardrails Gemini
├── src/
│   ├── __tests__/App.test.tsx            # 9 teste unitare și de integrare (Vitest + RTL)
│   ├── components/
│   │   ├── Header.tsx                    # Navigare sticky + meniu mobil accesibil
│   │   ├── Hero.tsx                      # Hero Piano Black OLED cu studio photo
│   │   ├── HardwareShowcase.tsx          # Explorer 4 unghiuri (WAI-ARIA Tabs) + tabel specs
│   │   ├── GameLibrary.tsx               # Librărie filtrabilă pe genuri cu aria-live
│   │   ├── RetailPartners.tsx            # Altex, eMAG, Flanco, Media Galaxy
│   │   ├── CommunityBand.tsx             # Bandă Cobalt pentru Instagram, Facebook, TikTok
│   │   ├── Footer.tsx                    # Atribuiri Domeniu Public & disclaimer educațional
│   │   ├── Icons.tsx                     # Iconițe SVG & badge-uri retail
│   │   └── VitaAssistant.tsx             # Widget de chat Gemini AI
│   ├── data/campaign.ts                  # Datele campaniei (modele, jocuri, parteneri, social)
│   ├── App.tsx                           # Compoziția principală a paginii
│   ├── index.css                         # Token-uri Tailwind v4 & stilizare suprafețe browser
│   └── main.tsx                          # Punct de intrare React
├── Dockerfile                            # Build multi-stage (dev → build → prod Node 22)
├── docker-compose.yml                    # Servicii Docker `web` (8080) și `dev` (5173)
├── nginx.conf                            # Configurare Nginx păstrată din versiunea statică inițială
├── .env.example                          # Model pentru variabilele de mediu (fără secrete)
├── PRODUCT.md                            # Contextul produsului și constrângerile campaniei
├── DESIGN.md                             # Documentația sistemului vizual final
├── Prezentare_PS_Vita_EMarketing.pptx    # Prezentare PowerPoint (10 slide-uri)
└── Documentatie_PS_Vita_EMarketing.docx  # Documentație Word (~8 pagini)
```

---

## Documentație și livrabile

- [**Prezentare_PS_Vita_EMarketing.pptx**](Prezentare_PS_Vita_EMarketing.pptx) — prezentare editorială PowerPoint (10 slide-uri: obiective, personas, SWOT, 4P, capturi site, parteneri, social media, Gemini AI, KPI).
- [**Documentatie_PS_Vita_EMarketing.docx**](Documentatie_PS_Vita_EMarketing.docx) — documentație completă de proiect (~8 pagini).
- [**PRODUCT.md**](PRODUCT.md) — scopul produsului, audiență, principii și constrângeri.
- [**DESIGN.md**](DESIGN.md) — token-uri de culoare, contrast verificat, tipografie și pattern-uri structurale.
- [**docs/superpowers/specs/2026-12-12-ps-vita-showcase-design.md**](docs/superpowers/specs/2026-12-12-ps-vita-showcase-design.md) — documentul de design Superpowers.
- [**docs/superpowers/plans/2026-12-12-ps-vita-showcase.md**](docs/superpowers/plans/2026-12-12-ps-vita-showcase.md) — planul de implementare Superpowers.

---

## Securitate și confidențialitatea cheilor API

- Cheia **`GEMINI_API_KEY`** **nu este inclusă** în codul sursă, în bundle-ul frontend sau în istoricul Git.
- Fișierele `.env` și `.env.*` (cu excepția `.env.example`) sunt ignorate atât în [`.gitignore`](.gitignore), cât și în [`.dockerignore`](.dockerignore).
- Cererile către Google Gemini trec exclusiv prin proxy-ul backend (`POST /api/chat`), care aplică validarea lungimii/structurii mesajelor, antete de securitate HTTP (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) și rate limiting (`25 cereri/minut` per IP).

---

## Proveniență media și mențiuni legale

Toate fotografiile hardware PS Vita și wordmark-ul sunt din **Domeniul Public (Public Domain)** via Wikimedia Commons:

- **PlayStation Vita PCH-1101 OLED & PCH-2001 Slim (Studio Photos)** — [Evan-Amos (Vanamo Online Game Museum)](https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.png) · *Public Domain*
- **PlayStation Vita Wordmark (SVG)** — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PlayStation_Vita_logo.svg) · *Public Domain*

*Proiect educațional realizat pentru disciplina **E-Marketing**. PlayStation și PS Vita sunt mărci înregistrate ale Sony Interactive Entertainment. Acest proiect nu este afiliat, sponsorizat sau aprobat oficial de Sony Interactive Entertainment.*
