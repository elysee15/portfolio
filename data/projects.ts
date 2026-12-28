/**
 * Every project shipped, listed flat for `/projets`, and the selection the home page shows.
 * Editorial copy lives here rather than in the components.
 *
 * Nothing here is a `Date` or a class: the section renders inside a `use cache`
 * tree and cached values must stay serializable.
 *
 * Every description is written in both languages: `tests/projects-groups.test.ts`
 * fails otherwise. Nothing here is invented to fill a field.
 */

import type { Localized } from "@/i18n/localized";

export type ProjectKind = "entreprise" | "personnel";

export interface ProjectEntry {
  /** Identity everywhere: the row's link (`/projets/<slug>`) and the preview id. */
  slug: string;
  name: string;
  kind: ProjectKind;
  /** Company projects only — the employer, shown as the row's meta. */
  company?: string;
  /** Personal projects only — the year, shown as the row's meta. */
  year?: string;
  stack: readonly string[];
  /** One line, no second sentence: the row is a list item, not a card. */
  desc: Localized;
  role?: Localized;
  result?: Localized;
  /**
   * The live product, when there is one: an absolute URL. It is not where the
   * row points — that is the case study — it is what the cursor preview shows.
   */
  href?: string;
}

/** Newest first, grouped by employer — the list renders in this order. */
export const projects: readonly ProjectEntry[] = [
  {
    slug: "paynah-b2c",
    name: "PAYNAH B2C",
    kind: "entreprise",
    company: "PAYNAH",
    stack: [],
    desc: {
      fr: "Application web grand public pour envoyer, recevoir et recharger de l’argent.",
      en: "Consumer web app to send, receive and top up money.",
    },
  },
  {
    slug: "paynah-tower",
    name: "PAYNAH Tower",
    kind: "entreprise",
    company: "PAYNAH",
    stack: [],
    desc: {
      fr: "Back-office pour suivre les clients, leurs transactions et leurs réclamations.",
      en: "Back office to follow customers, their transactions and their complaints.",
    },
  },
  {
    slug: "paynah-hub",
    name: "PAYNAH Hub",
    kind: "entreprise",
    company: "PAYNAH",
    stack: [],
    desc: {
      fr: "Page de paiement publique des marchands, par carte, Mobile Money ou QR code.",
      en: "Public payment page for merchants, by card, mobile money or QR code.",
    },
  },
  {
    slug: "gms-adtrack",
    name: "GMS Adtrack",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: {
      fr: "Centralisation et analyse de données publicitaires.",
      en: "Centralisation and analysis of advertising data.",
    },
  },
  {
    slug: "rtiplay",
    name: "RTIPlay",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: { fr: "Front-office VOD et son UI Kit.", en: "VOD front office and its UI kit." },
    href: "https://rtiplay.ci/",
  },
  {
    slug: "docshield",
    name: "Docshield",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: { fr: "Sécurisation de documents.", en: "Document security." },
    href: "https://www.veone.net/docshield/",
  },
  {
    slug: "cnps-census",
    name: "CNPS Census",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: {
      fr: "Enregistrement des travailleurs indépendants.",
      en: "Registration of self-employed workers.",
    },
  },
  {
    slug: "vod-nci",
    name: "VOD NCI",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: { fr: "Évolutions de la plateforme VOD.", en: "Changes to the VOD platform." },
    href: "https://www.nci.ci/",
  },
  {
    slug: "aynid-io",
    name: "Aynid.io",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: {
      fr: "Landing page SEO avec CI/CD et déploiement Docker.",
      en: "SEO landing page with CI/CD and Docker deployment.",
    },
  },
  {
    slug: "aynid-shop",
    name: "Aynid Shop",
    kind: "entreprise",
    company: "VEONE",
    stack: [],
    desc: {
      fr: "Plugins Grafana personnalisés connectés à Prometheus.",
      en: "Custom Grafana plugins connected to Prometheus.",
    },
  },
  {
    slug: "orange-boutique",
    name: "Orange Boutique",
    kind: "entreprise",
    company: "Orange CI",
    stack: [],
    desc: {
      fr: "Refonte visuelle et nouvelles fonctionnalités.",
      en: "Visual redesign and new features.",
    },
    href: "https://laboutique.orange.ci/accueil",
  },
  {
    slug: "djingo",
    name: "Djingo",
    kind: "entreprise",
    company: "Orange CI",
    stack: [],
    desc: {
      fr: "Chatbot d’Orange CI, développé avec Smartly pour réduire les passages en agence.",
      en: "Orange CI’s chatbot, developed with Smartly to reduce store visits.",
    },
  },
  {
    slug: "dafexpert",
    name: "DAFExpert",
    kind: "entreprise",
    company: "AKIL",
    stack: [],
    desc: { fr: "Architecture modulaire et CI/CD.", en: "Modular architecture and CI/CD." },
  },
  {
    slug: "digitexpert",
    name: "DIGITEXPERT",
    kind: "entreprise",
    company: "AKIL",
    stack: [],
    desc: { fr: "API REST.", en: "REST API." },
  },
  {
    slug: "iddataweb",
    name: "IDDATAWEB",
    kind: "entreprise",
    company: "AKIL",
    stack: [],
    desc: {
      fr: "Maintenance et fonctionnalités sur l’admin.",
      en: "Maintenance and features for the admin platform.",
    },
    href: "https://www.iddataweb.com/",
  },
  {
    slug: "ovation",
    name: "Ovation",
    kind: "personnel",
    year: "2026",
    stack: [],
    desc: {
      fr: "Billetterie de concerts, spectacles et conférences en Afrique de l’Ouest.",
      en: "Ticketing for concerts, shows and conferences across West Africa.",
    },
    href: "https://ovation-jade.vercel.app/",
  },
  {
    slug: "life",
    name: "Life",
    kind: "personnel",
    year: "2026",
    stack: [],
    desc: {
      fr: "Application mobile pour suivre tâches, dettes, prêts et rappels, seul ou à plusieurs.",
      en: "Mobile app to keep track of tasks, debts, loans and reminders, alone or with others.",
    },
  },
  {
    slug: "lapige",
    name: "La Pige",
    kind: "personnel",
    year: "2026",
    stack: [],
    desc: {
      fr: "Annuaire de travailleurs indépendants, avec son parcours de candidature.",
      en: "Directory of self-employed workers, with its application process.",
    },
    href: "https://lapige.vercel.app/",
  },
  {
    slug: "art-gallery",
    name: "Art Gallery",
    kind: "personnel",
    year: "2026",
    stack: [],
    desc: {
      fr: "Galerie d’œuvres, une page par pièce.",
      en: "Gallery of artworks, one page per artwork.",
    },
    href: "https://art-gallery-nu-eight.vercel.app/",
  },
  {
    slug: "babi-music",
    name: "BabiMusic",
    kind: "personnel",
    year: "2026",
    stack: [],
    desc: {
      fr: "Vitrine de clips, freestyles et collaborations d’artistes.",
      en: "Showcase of music videos, freestyles and artist collaborations.",
    },
    href: "https://babi-music.vercel.app/",
  },
  {
    slug: "brvm-trader",
    name: "BRVM Trader",
    kind: "personnel",
    year: "2026",
    stack: [],
    desc: {
      fr: "Plugin Claude Code pour analyser les actions de la BRVM et se former à la bourse.",
      en: "Claude Code plugin for analysing stocks on the BRVM, West Africa’s regional exchange, and learning to invest.",
    },
  },
  {
    slug: "spotify-clone",
    name: "Spotify Clone",
    kind: "personnel",
    year: "2022",
    stack: [],
    desc: {
      fr: "Clone de Spotify : lecture, playlists et bibliothèque.",
      en: "Spotify clone: playback, playlists and library.",
    },
    href: "https://nextjs-spotify-clone-jade.vercel.app/",
  },
];

/** The home page's projects, by slug, in display order. */
export const homeSelection: readonly string[] = [
  "ovation",
  "rtiplay",
  "gms-adtrack",
  "orange-boutique",
  "paynah-b2c",
];

// TODO: the stacks of the personal projects.
