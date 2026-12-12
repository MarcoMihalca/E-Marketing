export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

export interface HardwareView {
  id: string;
  label: string;
  model: string;
  image: string;
  alt: string;
  caption: string;
  highlight: string;
  isCutout?: boolean;
}

export const HARDWARE_VIEWS: HardwareView[] = [
  {
    id: 'oled-front',
    label: 'PCH-1101 OLED',
    model: 'Modelul original (2011)',
    image: 'images/ps-vita-1101-oled.png',
    alt: 'PlayStation Vita PCH-1101 OLED văzut din față, cu ecran de 5 inci și două stick-uri analogice',
    caption:
      'Panoul Samsung OLED de 5 inci oferă un negru absolut și un contrast care face jocurile portabile să arate viu chiar și la peste un deceniu de la lansare.',
    highlight: '5.0" OLED · 960 × 544 px · 260 g',
    isCutout: true,
  },
  {
    id: 'slim-front',
    label: 'PCH-2001 Slim',
    model: 'Revizia Slim (2013)',
    image: 'images/ps-vita-2001-front.jpg',
    alt: 'PlayStation Vita PCH-2001 Slim din față, cu profil subțiat și butoane rotunjite',
    caption:
      'Cu 20% mai subțire și 15% mai ușoară, seria 2000 adaugă 1 GB memorie internă, port universal Micro-USB și o autonomie extinsă pentru sesiuni lungi în deplasare.',
    highlight: '5.0" IPS LCD · Micro-USB · 219 g',
  },
  {
    id: 'slim-angle',
    label: 'Ergonomie Dual-Stick',
    model: 'Profil și controale',
    image: 'images/ps-vita-2001-angle.jpg',
    alt: 'PlayStation Vita PCH-2001 văzut din unghi frontal-dreapta, evidențiind ergonomia butoanelor PlayStation și stick-ul drept',
    caption:
      'Prima consolă portabilă mainstream cu două stick-uri analogice reale, D-pad precis cu micro-switch-uri și o curbură laterală gândită pentru sesiuni de ore întregi.',
    highlight: 'Dual Analog · Giroscop 6 axe · Difuzoare stereo',
  },
  {
    id: 'rear-touch',
    label: 'Rear Touch Pad',
    model: 'Suprafața tactilă dorsală',
    image: 'images/ps-vita-2001-rear.jpg',
    alt: 'Spatele consolei PlayStation Vita PCH-2001 cu panoul tactil dorsal multi-touch și camera din spate',
    caption:
      'Panoul tactil multi-touch de pe spate și degajările ergonomice pentru degete permit gesturi de prindere, zoom și interacțiune fără a acoperi ecranul.',
    highlight: 'Multi-Touch Capacitiv · Cameră dorsală · Prindere ergonomică',
  },
];

export interface SpecRow {
  label: string;
  oled: string;
  slim: string;
}

export const SPEC_ROWS: SpecRow[] = [
  {
    label: 'Ecran',
    oled: '5.0" OLED multi-touch',
    slim: '5.0" IPS LCD multi-touch',
  },
  {
    label: 'Rezoluție',
    oled: '960 × 544 px (220 ppi)',
    slim: '960 × 544 px (220 ppi)',
  },
  {
    label: 'Procesor / GPU',
    oled: 'ARM Cortex-A9 4-core · SGX543MP4+',
    slim: 'ARM Cortex-A9 4-core · SGX543MP4+',
  },
  {
    label: 'Greutate',
    oled: '260 g (Wi-Fi)',
    slim: '219 g (Wi-Fi)',
  },
  {
    label: 'Grosime',
    oled: '18.6 mm',
    slim: '15.0 mm',
  },
  {
    label: 'Memorie internă',
    oled: 'Necesită card PS Vita',
    slim: '1 GB integrat + slot card',
  },
  {
    label: 'Încărcare & Date',
    oled: 'Port proprietar PlayStation',
    slim: 'Micro-USB standard',
  },
  {
    label: 'Autonomie jocuri',
    oled: '3 – 5 ore',
    slim: '4 – 6 ore',
  },
];

export type GameGenre = 'Toate' | 'RPG' | 'Acțiune' | 'Indie';

export interface IconicGame {
  id: string;
  title: string;
  year: string;
  genre: Exclude<GameGenre, 'Toate'>;
  studio: string;
  summary: string;
  vitaFeature: string;
}

export const GAME_GENRES: GameGenre[] = ['Toate', 'RPG', 'Acțiune', 'Indie'];

export const ICONIC_GAMES: IconicGame[] = [
  {
    id: 'persona-4-golden',
    title: 'Persona 4 Golden',
    year: '2012',
    genre: 'RPG',
    studio: 'Atlus',
    summary:
      'Referința absolută JRPG pe console portabile — peste 80 de ore de poveste, muzică memorabilă și o paletă galben-cobalt care strălucește pe ecranul OLED.',
    vitaFeature: 'Contrast OLED & sesiuni suspend-resume instant',
  },
  {
    id: 'gravity-rush',
    title: 'Gravity Rush',
    year: '2012',
    genre: 'Acțiune',
    studio: 'Japan Studio',
    summary:
      'O aventură verticală în care controlezi direcția gravitației prin orașul suspendat Hekseville, construită special în jurul senzorilor de mișcare ai consolei.',
    vitaFeature: 'Control giroscopic pe 6 axe',
  },
  {
    id: 'uncharted-golden-abyss',
    title: 'Uncharted: Golden Abyss',
    year: '2011',
    genre: 'Acțiune',
    studio: 'Bend Studio',
    summary:
      'Dovada tehnică a lansării PS Vita: grafică de consolă de salon în palmă, țintire fină cu cele două stick-uri analogice și puzzle-uri tactile.',
    vitaFeature: 'Dual Analog + ecran tactil frontal și dorsal',
  },
  {
    id: 'tearaway',
    title: 'Tearaway',
    year: '2013',
    genre: 'Indie',
    studio: 'Media Molecule',
    summary:
      'O lume artizanală din hârtie care transformă fiecare senzor al consolei într-o mecanică de joc: degetele tale „intră” în decor prin panoul din spate.',
    vitaFeature: 'Rear Touch Pad, cameră frontală și microfon',
  },
  {
    id: 'ys-viii',
    title: 'Ys VIII: Lacrimosa of Dana',
    year: '2017',
    genre: 'RPG',
    studio: 'Nihon Falcom',
    summary:
      'Explorare rapidă pe o insulă misterioasă, lupte fluide la 60 fps în zonele cheie și una dintre cele mai apreciate coloane sonore din istoria consolei.',
    vitaFeature: 'Control precis în lupte rapide',
  },
  {
    id: 'hotline-miami',
    title: 'Hotline Miami',
    year: '2013',
    genre: 'Indie',
    studio: 'Dennaton Games',
    summary:
      'PS Vita a devenit casa preferată a jocurilor indie de precizie: D-pad-ul rapid și cele două stick-uri transformă fiecare nivel într-un ritual hipnotic.',
    vitaFeature: 'D-Pad cu răspuns tactic & Cross-Buy PlayStation',
  },
];

export type PartnerId = 'altex' | 'emag' | 'flanco' | 'mediagalaxy';

export interface RetailPartner {
  id: PartnerId;
  name: string;
  tagline: string;
  availabilityNote: string;
  url: string;
  ctaLabel: string;
}

export const RETAIL_PARTNERS: RetailPartner[] = [
  {
    id: 'altex',
    name: 'Altex',
    tagline: 'Partener Retail Gaming & Console',
    availabilityNote:
      'Console PlayStation, accesorii compatibile, huse de protecție și selecție de jocuri în rețeaua națională și online.',
    url: 'https://altex.ro/cauta/?q=playstation+vita',
    ctaLabel: 'Verifică pe Altex',
  },
  {
    id: 'emag',
    name: 'eMAG',
    tagline: 'Marketplace & Parteneri Verificați',
    availabilityNote:
      'Oferte pentru console PS Vita de colecție, încărcătoare, carduri de memorie și titluri fizice cu livrare rapidă la easybox.',
    url: 'https://www.emag.ro/search/playstation+vita',
    ctaLabel: 'Verifică pe eMAG',
  },
  {
    id: 'flanco',
    name: 'Flanco',
    tagline: 'Electronice & Ecosistem PlayStation',
    availabilityNote:
      'Accesorii de gaming portabil, căști audio și carduri valorice PlayStation disponibile în magazine și online.',
    url: 'https://www.flanco.ro/catalogsearch/result/?q=playstation',
    ctaLabel: 'Verifică pe Flanco',
  },
  {
    id: 'mediagalaxy',
    name: 'Media Galaxy',
    tagline: 'Destinație Gaming & Colecționari',
    availabilityNote:
      'Secțiune dedicată ecosistemului PlayStation, ediții fizice și accesorii esențiale pentru pasionații de console.',
    url: 'https://mediagalaxy.ro/cauta/?q=playstation+vita',
    ctaLabel: 'Verifică pe Media Galaxy',
  },
];

export type SocialId = 'instagram' | 'facebook' | 'tiktok';

export interface SocialChannel {
  id: SocialId;
  name: string;
  handle: string;
  description: string;
  url: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@psvita.romania · #psvita',
    description:
      'Fotografii macro cu ediții OLED & Slim, recomandări vizuale de jocuri și colecții din comunitate.',
    url: 'https://www.instagram.com/explore/tags/psvita/',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Comunitatea PS Vita România',
    description:
      'Discuții despre jocuri clasice, ghiduri de întreținere a consolei și anunțuri despre oferte la parteneri.',
    url: 'https://www.facebook.com/search/top?q=playstation%20vita',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@psvita.romania · #psvita',
    description:
      'Clipuri scurte cu comparații OLED vs LCD, gameplay portabil și secrete ascunse ale hardware-ului Vita.',
    url: 'https://www.tiktok.com/tag/psvita',
  },
];

export const MEDIA_CREDITS = [
  {
    title: 'PlayStation Vita PCH-1101 OLED & PCH-2001 Slim (Studio Photos)',
    author: 'Evan-Amos (Vanamo Online Game Museum)',
    license: 'Domeniu Public (Public Domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:PlayStation-Vita-1101-FL.png',
  },
  {
    title: 'PlayStation Vita Wordmark (SVG)',
    author: 'Wikimedia Commons',
    license: 'Domeniu Public (Public Domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:PlayStation_Vita_logo.svg',
  },
];
