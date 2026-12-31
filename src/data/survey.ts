/**
 * Datele chestionarului Google Forms:
 * „Chestionar – Studiu de piață privind consola PlayStation Vita”
 *
 * Cum actualizezi răspunsurile mai târziu:
 * 1. Completează `totalRespondents` și `lastUpdated` (ex: 48 și 'ianuarie 2027').
 * 2. La indicatorii cheie (`metrics`), completează `value` (ex: '83%', '4.2 / 5').
 * 3. La fiecare opțiune din întrebări, completează `percentage` (0–100) și, opțional, `count`.
 * 4. La `openSuggestions`, adaugă răspunsuri anonimizate de la întrebarea 29.
 *
 * Valorile `null` și lista goală `[]` sunt afișate intenționat ca spații libere
 * („—” / mesaj de așteptare), fără date inventate.
 */

export const SURVEY_META = {
  formUrl: 'https://forms.gle/TssjxZkKL66UV55t7',
  title: 'Chestionar – Studiu de piață privind consola PlayStation Vita',
  totalQuestions: 29,
  estimatedDuration: '5–7 min',
  totalRespondents: 17 as number | null,
  lastUpdated: '27 decembrie 2026' as string | null,
};

export interface SurveyMetric {
  id: string;
  label: string;
  questionRef: string;
  value: string | null;
  hint: string;
}

export const SURVEY_METRICS: SurveyMetric[] = [
  {
    id: 'awareness',
    label: 'Au auzit de PS Vita',
    questionRef: 'Î16',
    value: '71%',
    hint: 'Cunosc consola sau au auzit de ea (12/17)',
  },
  {
    id: 'portability',
    label: 'Importanță portabilitate',
    questionRef: 'Î9',
    value: '3.00 / 5',
    hint: 'Medie pe scala 1 – 5',
  },
  {
    id: 'appeal',
    label: 'Atractivitate consolă dedicată',
    questionRef: 'Î19',
    value: '3.41 / 5',
    hint: 'Medie pe scala 1 – 5',
  },
  {
    id: 'intent',
    label: 'Probabilitate achiziție (12 luni)',
    questionRef: 'Î24',
    value: '1.59 / 5',
    hint: 'Medie pe scala 1 – 5',
  },
];

export type SurveyTabId =
  | 'dorinte'
  | 'bariere'
  | 'cumparare'
  | 'promovare';

export interface SurveyOption {
  label: string;
  percentage: number | null;
  count: number | null;
}

export interface SurveyQuestion {
  id: string;
  code: string;
  prompt: string;
  typeLabel: 'Selecție multiplă' | 'Răspuns unic' | 'Scală 1–5';
  options: SurveyOption[];
}

export interface SurveyTab {
  id: SurveyTabId;
  label: string;
  summary: string;
  questions: SurveyQuestion[];
}

const filledOption = (label: string, count: number, total = 17): SurveyOption => ({
  label,
  percentage: Math.round((count * 100) / total),
  count,
});

export const SURVEY_TABS: SurveyTab[] = [
  {
    id: 'dorinte',
    label: 'Ce contează',
    summary:
      'Caracteristicile esențiale ale unei console portabile și motivele care i-ar determina pe gameri să aleagă PS Vita.',
    questions: [
      {
        id: 'q18',
        code: 'Î18',
        prompt:
          'Ce caracteristici a unei console portabile considerați că este importantă?',
        typeLabel: 'Selecție multiplă',
        options: [
          filledOption('Calitatea jocurilor disponibile', 13),
          filledOption('Performanța tehnică', 12),
          filledOption('Autonomia bateriei', 10),
          filledOption('Calitatea ecranului', 9),
          filledOption('Designul și dimensiunile', 3),
          filledOption('Prețul', 8),
          filledOption('Posibilitatea de a juca oriunde', 10),
          filledOption('Nu am o preferință', 1),
        ],
      },
      {
        id: 'q20',
        code: 'Î20',
        prompt: 'Ce v-ar determina să cumpărați o consolă PS Vita?',
        typeLabel: 'Selecție multiplă',
        options: [
          filledOption('Posibilitatea de a juca oriunde', 5),
          filledOption('Jocurile exclusive disponibile pe consolă', 6),
          filledOption('Prețul accesibil', 4),
          filledOption('Designul compact', 3),
          filledOption('Nostalgia sau interesul pentru console mai vechi', 6),
          filledOption('Colecționarea consolelor', 4),
          filledOption('Recomandările prietenilor', 3),
          filledOption('Nu aș cumpăra o consolă PS Vita', 3),
        ],
      },
    ],
  },
  {
    id: 'bariere',
    label: 'Bariere & buget',
    summary:
      'Aspectele care frânează decizia de cumpărare și pragul maxim de preț acceptat pentru o consolă PS Vita second-hand.',
    questions: [
      {
        id: 'q21',
        code: 'Î21',
        prompt:
          'Ce aspecte v-ar putea împiedica să cumpărați o consolă PS Vita?',
        typeLabel: 'Selecție multiplă',
        options: [
          filledOption('Prețul prea ridicat', 8),
          filledOption('Vechimea consolei', 3),
          filledOption('Lipsa jocurilor noi', 5),
          filledOption('Autonomia bateriei', 3),
          filledOption('Disponibilitatea redusă pe piață', 4),
          filledOption('Prefer să joc pe PC sau pe alte console', 6),
          filledOption('Consola nu mă interesează', 1),
          filledOption('Alt motiv', 1),
          filledOption('Niciunul dintre aceste aspecte', 3),
        ],
      },
      {
        id: 'q22',
        code: 'Î22',
        prompt:
          'Care este suma maximă pe care ați plăti-o pentru o consolă PS Vita second-hand în stare bună de funcționare?',
        typeLabel: 'Răspuns unic',
        options: [
          filledOption('Sub 600 lei', 5),
          filledOption('600–799 lei', 4),
          filledOption('800–999 lei', 5),
          filledOption('1.000–1.199 lei', 0),
          filledOption('1.200–1.400 lei', 0),
          filledOption('Peste 1.400 lei', 0),
          filledOption('Nu aș cumpăra o astfel de consolă', 3),
        ],
      },
      {
        id: 'q24',
        code: 'Î24',
        prompt:
          'Cât de probabil este să cumpărați o consolă PS Vita în următoarele 12 luni?',
        typeLabel: 'Scală 1–5',
        options: [
          filledOption('1 — Foarte puțin probabil', 12),
          filledOption('2 — Puțin probabil', 3),
          filledOption('3 — Neutru', 0),
          filledOption('4 — Probabil', 1),
          filledOption('5 — Foarte probabil', 1),
        ],
      },
    ],
  },
  {
    id: 'cumparare',
    label: 'Cumpărare & încredere',
    summary:
      'Canalele preferate de achiziție, factorii care inspiră încredere la cumpărare și alternativele luate în calcul la același buget.',
    questions: [
      {
        id: 'q23',
        code: 'Î23',
        prompt: 'De unde ați prefera să cumpărați o consolă PS Vita?',
        typeLabel: 'Răspuns unic',
        options: [
          filledOption('Magazine online specializate în gaming', 2),
          filledOption('Magazine fizice de electronice sau gaming', 2),
          filledOption('Platforme de vânzări second-hand (OLX, Vinted etc.)', 9),
          filledOption('Marketplace-uri online (eMAG etc.)', 1),
          filledOption('Direct de la persoane fizice sau colecționari', 0),
          filledOption('Nu sunt interesat(ă) de achiziție', 3),
        ],
      },
      {
        id: 'q26',
        code: 'Î26',
        prompt:
          'Ce v-ar da cea mai mare încredere la cumpărarea unei console PS Vita second-hand?',
        typeLabel: 'Răspuns unic',
        options: [
          filledOption('Posibilitatea de a testa consola înainte de plată', 4),
          filledOption('O garanție oferită de vânzător', 5),
          filledOption('Posibilitatea de retur', 2),
          filledOption('Recenziile pozitive ale vânzătorului', 2),
          filledOption('Un videoclip recent care arată consola în funcțiune', 1),
          filledOption('Informații despre starea bateriei', 0),
          filledOption('Alt factor', 0),
          filledOption('Nu aș cumpăra o consolă second-hand', 3),
        ],
      },
      {
        id: 'q25',
        code: 'Î25',
        prompt:
          'La același buget, ce ați alege în locul unei console PS Vita?',
        typeLabel: 'Răspuns unic',
        options: [
          filledOption('O altă consolă portabilă Sony (PSP)', 0),
          filledOption('O consolă Nintendo DS sau 3DS', 3),
          filledOption('O consolă Nintendo Switch Lite', 7),
          filledOption('O consolă portabilă pentru jocuri retro', 1),
          filledOption('Un accesoriu pentru jocuri pe telefon', 0),
          filledOption('O altă alternativă', 2),
          filledOption('Aș alege tot consola PS Vita', 2),
          filledOption('Nu aș face o astfel de achiziție', 2),
        ],
      },
    ],
  },
  {
    id: 'promovare',
    label: 'Canale & conținut',
    summary:
      'Sursele de informare consultate înainte de achiziție și formatele de conținut care cântăresc cel mai mult în decizie.',
    questions: [
      {
        id: 'q27',
        code: 'Î27',
        prompt:
          'Unde ați căuta informații despre consola PS Vita înainte de a lua o decizie?',
        typeLabel: 'Selecție multiplă',
        options: [
          filledOption('YouTube', 13),
          filledOption('TikTok', 4),
          filledOption('Instagram', 1),
          filledOption('Grupuri de Facebook', 0),
          filledOption('Reddit, Discord sau forumuri de gaming', 8),
          filledOption('Site-uri de specialitate și bloguri', 4),
          filledOption('Recenzii din magazine online', 4),
          filledOption('Prieteni sau familie', 5),
          filledOption('Alte surse', 0),
          filledOption('Nu aș căuta informații', 0),
        ],
      },
      {
        id: 'q28',
        code: 'Î28',
        prompt:
          'Ce tip de conținut v-ar ajuta cel mai mult să decideți dacă merită să cumpărați o consolă PS Vita?',
        typeLabel: 'Selecție multiplă',
        options: [
          filledOption('Demonstrații video cu jocuri pe consolă', 8),
          filledOption('Comparații cu alte console portabile', 7),
          filledOption('Recenzii ale utilizatorilor după o perioadă lungă de folosire', 10),
          filledOption('Un ghid pentru verificarea unei console second-hand', 2),
          filledOption('O prezentare a costurilor pentru consolă, jocuri și accesorii', 2),
          filledOption('Alt tip de conținut', 1),
          filledOption('Niciunul', 2),
        ],
      },
    ],
  },
];

export interface SurveySuggestion {
  id: string;
  quote: string;
  context?: string;
}

/**
 * Întrebarea 29: „Ce sugestii aveți pentru promovarea consolei PlayStation Vita?”
 * Lasă lista goală până la centralizarea răspunsurilor reale.
 * Exemplu format: { id: 'r1', quote: '...', context: 'Student(ă) · 18–24 ani' }
 */
export const OPEN_SUGGESTIONS: SurveySuggestion[] = [
  {
    id: 'r1',
    quote:
      'Focusul central sa fie pe varietatea jocurilor care se pot juca pe o consola PS Vita, in special in urma noului val de port-uri accesibile consolelor mai vechi.',
    context: 'Angajat(ă) · 18–24 ani',
  },
  {
    id: 'r2',
    quote: 'Videoclipuri cu funcționarea ei, jocurile și gameplay',
    context: 'Student(ă) · 18–24 ani',
  },
  {
    id: 'r3',
    quote: 'marketing online',
    context: 'Student(ă) · 18–24 ani',
  },
  {
    id: 'r4',
    quote: 'Hatsune Miku!',
    context: 'Antreprenor / Lucrez pe cont propriu · 18–24 ani',
  },
  {
    id: 'r5',
    quote: 'Reduceri.',
    context: 'Student(ă) · 18–24 ani',
  },
  {
    id: 'r6',
    quote: 'Videoclipuri scurte si entertaining',
    context: 'Angajat(ă) · 25–34 ani',
  },
];
