import type { BrandData, FooterData, HeroData, JoinData } from '../types.js';

export interface Chapter {
  id: string;
  nav: string;
  number: string;
  year: string;
  kicker: string;
  title: string;
  body: string;
  art: 'handprint' | 'glyphs' | 'trail' | 'bones' | 'ape';
  marks: string[];
}

export interface Symbol {
  id: string;
  icon: 'ape' | 'triangle' | 'spade' | 'flame';
  name: string;
  code: string;
  text: string;
}

export interface Stat {
  value: number;
  label: string;
  suffix: string;
  note: string;
}

export interface Genre {
  name: string;
  note: string;
  intensity: number;
  icon: 'squad' | 'survival' | 'racing' | 'coop' | 'party';
}

export interface Rule {
  id: string;
  title: string;
  body: string;
}

export const discordUrl: string = 'https://discord.gg/E7xcUNAGFD';

export const brand: BrandData = {
  short: 'HoA',
  predecessor: 'BLG',
  predecessorLong: 'Blasteran Gorilla Babi',
};

export const hero: HeroData = {
  titleLines: ['Hall', 'Of Apes'],
  kicker: 'EST. 2024 — JAKARTA',
  lead: 'Dari BLG ke Hall Of Apes. Cerita kawanan yang mulai dari milsim dan tumbuh jadi komunitas lintas game.',
  primaryCta: 'Join Discord',
  secondaryCta: 'Follow the trail',
};

export const manifesto: string =
  'Hall Of Apes dulunya BLG, Blasteran Gorilla Babi. Lima babak, empat genre, satu kawanan. Nama berubah, cara mainnya tidak.';

export const marqueeWords: string[] = [
  'BLG EVOLUTION',
  'BLASTERAN GORILLA BABI',
  'ORIGIN TRAIL',
  '2024',
  'BEYOND FPS',
  'HALL OF APES',
];

export const marqueeWordsAlt: string[] = [
  'MASUK KAWANAN',
  'DISCORD',
  'PERSAUDARAAN',
  'SKILL',
  'FUN',
  'EST. 2024',
];

export const chapters: Chapter[] = [
  {
    id: 'origin',
    nav: '2024',
    number: '01',
    year: '2024',
    kicker: 'Origin Trail',
    title: 'Where it started',
    body:
      'Sekelompok teman yang suka Squad dan milsim membangun gaya main sendiri. Di sinilah BLG, Blasteran Gorilla Babi, lahir.',
    art: 'handprint',
    marks: ['Squad', 'Milsim', 'Gaya main sendiri'],
  },
  {
    id: 'marks',
    nav: 'BLG',
    number: '02',
    year: 'BLG',
    kicker: 'Old Symbols',
    title: 'The old symbols',
    body:
      'Simbol lama bukan sekadar logo. Setiap garis punya arti: kekuatan, tekad, pendiri, dan cara kawanan ini dilihat dari jauh.',
    art: 'glyphs',
    marks: ['Gorilla', 'Babi', 'Segitiga', 'Ace of Spades'],
  },
  {
    id: 'josgc',
    nav: 'JOSGC',
    number: '03',
    year: 'JOSGC',
    kicker: 'Milsim Ground',
    title: 'Finding our ground',
    body:
      'BLG tumbuh di scene milsim, terutama di JOSGC. Nama lama makin dikenal, ambisinya makin besar.',
    art: 'trail',
    marks: ['Latihan rutin', 'Operasi bareng', 'Nama dikenal'],
  },
  {
    id: 'beyond',
    nav: 'Beyond',
    number: '04',
    year: 'FPS+',
    kicker: 'Beyond FPS',
    title: 'Beyond one genre',
    body:
      'Survival, racing, co-op, dan game lain mulai masuk. Kawanan butuh identitas yang merangkul semua genre.',
    art: 'bones',
    marks: ['Survival', 'Racing', 'Co-op'],
  },
  {
    id: 'hoa',
    nav: 'HoA',
    number: '05',
    year: 'HoA',
    kicker: 'Hall Of Apes',
    title: 'A new name',
    body:
      'BLG menjadi Hall Of Apes. Logo dan nama baru, persaudaraan dan cara mainnya tetap sama.',
    art: 'ape',
    marks: ['New logo', 'New name', 'Same crew'],
  },
];

export const symbols: Symbol[] = [
  {
    id: 'gorilla',
    icon: 'ape',
    name: 'Gorilla & Babi',
    code: 'SIMBOL 01',
    text: 'Kekuatan dan tekad. Naik bareng, turun bareng.',
  },
  {
    id: 'triangle',
    icon: 'triangle',
    name: 'Segitiga',
    code: 'SIMBOL 02',
    text: 'Tiga pendiri: smbdy, Teree, BlackRaiderID. Tiga titik, satu arah.',
  },
  {
    id: 'spade',
    icon: 'spade',
    name: 'Ace of Spades',
    code: 'SIMBOL 03',
    text: 'Kartu terakhir yang selalu ditahan. Musuh melihatnya, lalu kalah.',
  },
];

export const stats: Stat[] = [
  { value: 2024, label: 'Founded', suffix: '', note: 'BLG berdiri' },
  { value: 5, label: 'Chapters', suffix: '', note: 'Origin trail' },
  { value: 4, label: 'Genres played', suffix: '+', note: 'FPS, survival, racing, co-op' },
  { value: 1, label: 'Crew', suffix: '', note: 'Satu kawanan sejak 2024' },
];

export const genres: Genre[] = [
  { name: 'Squad & Milsim', note: 'Akar kawanan', intensity: 96, icon: 'squad' },
  { name: 'Survival', note: 'Bertahan bersama', intensity: 82, icon: 'survival' },
  { name: 'Racing', note: 'Balapan tanpa drama', intensity: 70, icon: 'racing' },
  { name: 'Co-op', note: 'Satu tim, satu cerita', intensity: 88, icon: 'coop' },
  { name: 'Party Night', note: 'Malam untuk semua', intensity: 74, icon: 'party' },
];

export const rules: Rule[] = [
  { id: 'show', title: 'Show up', body: 'Klik join, lalu bicara di sini. Tidak ada yang menunggu diam-diam.' },
  { id: 'respect', title: 'Respect the crew', body: 'Bisa di-brief, bisa diajak tertawa. Ego di tempatnya.' },
  { id: 'learn', title: 'Keep learning', body: 'Skill naik bersama. Kesalahan adalah data, bukan aib.' },
  { id: 'fun', title: 'Serious, but fun', body: 'Kompetitif boleh, terlalu serius jangan. Tujuannya tetap main bersama.' },
];

export const join: JoinData = {
  kicker: 'EST. 2024 — STILL PLAYING',
  title: 'Join the crew',
  body:
    'HoA terbuka untuk pemain yang mau main bareng, belajar bareng, dan ikut menulis cerita baru di luar genre lama.',
  cta: 'Join the crew',
};

export const footer: FooterData = {
  notes: ['Hall Of Apes', 'BLG → HoA', 'Est. 2024'],
  legal: 'Dibuat oleh kawanan. Bukan halaman resmi, hanya dinding ini.',
};