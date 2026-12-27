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
  totalRespondents: null as number | null,
  lastUpdated: null as string | null,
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
    value: null,
    hint: 'Cunosc consola sau au auzit de ea',
  },
  {
    id: 'portability',
    label: 'Importanță portabilitate',
    questionRef: 'Î9',
    value: null,
    hint: 'Medie pe scala 1 – 5',
  },
  {
    id: 'appeal',
    label: 'Atractivitate consolă dedicată',
    questionRef: 'Î19',
    value: null,
    hint: 'Medie pe scala 1 – 5',
  },
  {
    id: 'intent',
    label: 'Probabilitate achiziție (12 luni)',
    questionRef: 'Î24',
    value: null,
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

const blankOption = (label: string): SurveyOption => ({
  label,
  percentage: null,
  count: null,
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
          blankOption('Calitatea jocurilor disponibile'),
          blankOption('Performanța tehnică'),
          blankOption('Autonomia bateriei'),
          blankOption('Calitatea ecranului'),
          blankOption('Designul și dimensiunile'),
          blankOption('Prețul'),
          blankOption('Posibilitatea de a juca oriunde'),
          blankOption('Nu am o preferință'),
        ],
      },
      {
        id: 'q20',
        code: 'Î20',
        prompt: 'Ce v-ar determina să cumpărați o consolă PS Vita?',
        typeLabel: 'Selecție multiplă',
        options: [
          blankOption('Posibilitatea de a juca oriunde'),
          blankOption('Jocurile exclusive disponibile pe consolă'),
          blankOption('Prețul accesibil'),
          blankOption('Designul compact'),
          blankOption('Nostalgia sau interesul pentru console mai vechi'),
          blankOption('Colecționarea consolelor'),
          blankOption('Recomandările prietenilor'),
          blankOption('Nu aș cumpăra o consolă PS Vita'),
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
          blankOption('Prețul prea ridicat'),
          blankOption('Vechimea consolei'),
          blankOption('Lipsa jocurilor noi'),
          blankOption('Autonomia bateriei'),
          blankOption('Disponibilitatea redusă pe piață'),
          blankOption('Prefer să joc pe PC sau pe alte console'),
          blankOption('Consola nu mă interesează'),
          blankOption('Alt motiv'),
          blankOption('Niciunul dintre aceste aspecte'),
        ],
      },
      {
        id: 'q22',
        code: 'Î22',
        prompt:
          'Care este suma maximă pe care ați plăti-o pentru o consolă PS Vita second-hand în stare bună de funcționare?',
        typeLabel: 'Răspuns unic',
        options: [
          blankOption('Sub 600 lei'),
          blankOption('600–799 lei'),
          blankOption('800–999 lei'),
          blankOption('1.000–1.199 lei'),
          blankOption('1.200–1.400 lei'),
          blankOption('Peste 1.400 lei'),
          blankOption('Nu aș cumpăra o astfel de consolă'),
        ],
      },
      {
        id: 'q24',
        code: 'Î24',
        prompt:
          'Cât de probabil este să cumpărați o consolă PS Vita în următoarele 12 luni?',
        typeLabel: 'Scală 1–5',
        options: [
          blankOption('1 — Foarte puțin probabil'),
          blankOption('2 — Puțin probabil'),
          blankOption('3 — Neutru'),
          blankOption('4 — Probabil'),
          blankOption('5 — Foarte probabil'),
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
          blankOption('Magazine online specializate în gaming'),
          blankOption('Magazine fizice de electronice sau gaming'),
          blankOption('Platforme de vânzări second-hand (OLX, Vinted etc.)'),
          blankOption('Marketplace-uri online (eMAG etc.)'),
          blankOption('Direct de la persoane fizice sau colecționari'),
          blankOption('Nu sunt interesat(ă) de achiziție'),
        ],
      },
      {
        id: 'q26',
        code: 'Î26',
        prompt:
          'Ce v-ar da cea mai mare încredere la cumpărarea unei console PS Vita second-hand?',
        typeLabel: 'Răspuns unic',
        options: [
          blankOption('Posibilitatea de a testa consola înainte de plată'),
          blankOption('O garanție oferită de vânzător'),
          blankOption('Posibilitatea de retur'),
          blankOption('Recenziile pozitive ale vânzătorului'),
          blankOption('Un videoclip recent care arată consola în funcțiune'),
          blankOption('Informații despre starea bateriei'),
          blankOption('Alt factor'),
          blankOption('Nu aș cumpăra o consolă second-hand'),
        ],
      },
      {
        id: 'q25',
        code: 'Î25',
        prompt:
          'La același buget, ce ați alege în locul unei console PS Vita?',
        typeLabel: 'Răspuns unic',
        options: [
          blankOption('O altă consolă portabilă Sony (PSP)'),
          blankOption('O consolă Nintendo DS sau 3DS'),
          blankOption('O consolă Nintendo Switch Lite'),
          blankOption('O consolă portabilă pentru jocuri retro'),
          blankOption('Un accesoriu pentru jocuri pe telefon'),
          blankOption('O altă alternativă'),
          blankOption('Aș alege tot consola PS Vita'),
          blankOption('Nu aș face o astfel de achiziție'),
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
          blankOption('YouTube'),
          blankOption('TikTok'),
          blankOption('Instagram'),
          blankOption('Grupuri de Facebook'),
          blankOption('Reddit, Discord sau forumuri de gaming'),
          blankOption('Site-uri de specialitate și bloguri'),
          blankOption('Recenzii din magazine online'),
          blankOption('Prieteni sau familie'),
          blankOption('Alte surse'),
          blankOption('Nu aș căuta informații'),
        ],
      },
      {
        id: 'q28',
        code: 'Î28',
        prompt:
          'Ce tip de conținut v-ar ajuta cel mai mult să decideți dacă merită să cumpărați o consolă PS Vita?',
        typeLabel: 'Selecție multiplă',
        options: [
          blankOption('Demonstrații video cu jocuri pe consolă'),
          blankOption('Comparații cu alte console portabile'),
          blankOption('Recenzii ale utilizatorilor după o perioadă lungă de folosire'),
          blankOption('Un ghid pentru verificarea unei console second-hand'),
          blankOption('O prezentare a costurilor pentru consolă, jocuri și accesorii'),
          blankOption('Alt tip de conținut'),
          blankOption('Niciunul'),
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
export const OPEN_SUGGESTIONS: SurveySuggestion[] = [];
