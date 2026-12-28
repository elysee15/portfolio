/**
 * Professional history for the home « Expérience » section. Editorial copy
 * lives here rather than in the components.
 *
 * Months are `YYYY-MM` strings, not `Date`: the section renders inside a
 * `use cache` tree and cached values must stay serializable. Prose is
 * `Localized` for the same reason the rest of `data/` is — the component
 * reads `[locale]`, it never picks a language.
 */

import type { Localized, LocalizedList } from "@/i18n/localized";

export interface ExperienceEntry {
  id: string;
  company: string;
  role: Localized;
  /** First month on the job, `YYYY-MM`. */
  start: string;
  /** Last month, `YYYY-MM`, or `null` while the job is current. */
  end: string | null;
  /** One line, always visible. */
  summary: Localized;
  /** Revealed by the row disclosure. Derived from the bio, nothing invented. */
  details: LocalizedList;
  stack: readonly string[];
}

/** Newest first — the list renders in this order, the timeline reverses it. */
export const experience: readonly ExperienceEntry[] = [
  {
    id: "paynah",
    company: "PAYNAH",
    role: {
      fr: "Développeur Frontend senior",
      en: "Senior Frontend Developer",
    },
    start: "2026-01",
    end: null,
    summary: {
      fr: "Frontend de PAYNAH B2C, Tower et Hub, architecture et workflows IA pour l’équipe.",
      en: "Frontend of PAYNAH B2C, Tower and Hub, architecture and AI workflows for the team.",
    },
    details: {
      fr: [
        "Sur PAYNAH B2C, l’application web grand public, je développe l’inscription, la connexion, les transferts, les cartes et le paiement de factures, avec une bibliothèque de composants animés.",
        "J’ai posé les bases de deux autres produits : Tower, le back-office des équipes internes, où j’ai surtout travaillé sur le support et les fiches clients, et Hub, la page de paiement publique par carte, Mobile Money ou QR code.",
        "J’ai refait la CI de PAYNAH B2C : des contrôles sur chaque pull request, et un temps médian passé de 214 à 10 secondes pour le lint et de 438 à 47 secondes pour les tests.",
        "Je travaille à l’échelle de l’équipe : structuration des composants, choix des patterns, conventions de code et revue.",
        "Les workflows IA — Claude, Cursor — sont outillés sur mesure : skills, rules et commands pour automatiser le récurrent et standardiser les pratiques.",
        "La couverture de tests unitaires est posée et maintenue sur les composants et les parcours critiques.",
      ],
      en: [
        "On PAYNAH B2C, the consumer web app, I build sign-up, login, transfers, cards and bill payments, along with a library of animated components.",
        "I laid the foundations of two other products: Tower, the back office for internal teams, where I worked mostly on support and customer records, and Hub, the public payment page by card, mobile money or QR code.",
        "I rebuilt the CI of PAYNAH B2C: checks on every pull request, and a median time down from 214 to 10 seconds for lint and from 438 to 47 seconds for tests.",
        "I work at the scale of the team: component structure, pattern choices, coding conventions and review.",
        "The AI workflows — Claude, Cursor — are tooled to measure: skills, rules and commands that automate the recurring work and standardise practice.",
        "Unit test coverage is set up and maintained on the components and the critical paths.",
      ],
    },
    stack: ["Next.js", "React", "TypeScript", "Motion", "Vitest", "Playwright"],
  },
  {
    id: "veone",
    company: "VEONE",
    role: {
      fr: "Développeur Frontend senior",
      en: "Senior Frontend Developer",
    },
    start: "2023-06",
    end: "2026-01",
    summary: {
      fr: "Frontend de GMS Adtrack, RTIPlay, Docshield et CNPS Census.",
      en: "Frontend of GMS Adtrack, RTIPlay, Docshield and CNPS Census.",
    },
    details: {
      fr: [
        "J’ai pris le frontend de plusieurs produits de bout en bout : la plateforme de centralisation et d’analyse de données publicitaires GMS Adtrack, le front-office de la plateforme VOD RTIPlay — avec son UI Kit —, la sécurisation de documents Docshield et la plateforme CNPS Census d’enregistrement des travailleurs indépendants.",
        "Autour : la VOD NCI au fil des retours clients, la landing page SEO d’Aynid.io avec son CI/CD et son image Docker, et des plugins Grafana branchés sur Prometheus pour les métriques d’Aynid Shop.",
        "En mission de consultant chez Orange CI : refonte visuelle et nouvelles fonctionnalités sur Orange Boutique, puis l’entraînement du chatbot Djingo avec Smartly pour réduire les passages en agence.",
      ],
      en: [
        "I owned the frontend of several products end to end: the advertising data platform GMS Adtrack, the front office of the VOD platform RTIPlay — with its UI kit —, the document security product Docshield, and CNPS Census, the registration platform for self-employed workers.",
        "Around those: the NCI VOD service as customer feedback came in, the SEO landing page for Aynid.io with its CI/CD and Docker image, and Grafana plugins wired to Prometheus for the Aynid Shop metrics.",
        "On a consulting engagement at Orange CI: a visual redesign and new features on Orange Boutique, then training the Djingo chatbot with Smartly to cut down on store visits.",
      ],
    },
    stack: ["React", "Next.js", "Angular", "TypeScript", "Docker", "Grafana"],
  },
  {
    id: "akil",
    company: "AKIL Technologies",
    role: { fr: "Développeur", en: "Developer" },
    start: "2020-01",
    end: "2023-03",
    summary: {
      fr: "Angular, NestJS, un premier UI Kit et des pipelines CI/CD.",
      en: "Angular, NestJS, a first UI kit and CI/CD pipelines.",
    },
    details: {
      fr: [
        "Un périmètre simple au départ : maintenir et étendre la plateforme d’administration IDDATAWEB en Angular, écrire des composants, les brancher à une API, les faire tenir sur tous les écrans.",
        "Puis des fondations : une architecture modulaire et un CI/CD sur DAFExpert, un UI Kit basé sur Material UI et Emotion, les ressources API de DIGITEXPERT en NestJS et MongoDB, et une plateforme de web scraping en Python avec Scrapy et RabbitMQ pour passer les traitements en asynchrone.",
      ],
      en: [
        "A simple scope at first: maintaining and extending the IDDATAWEB admin platform in Angular — writing components, wiring them to an API, making them hold on every screen.",
        "Then the foundations: a modular architecture and CI/CD on DAFExpert, a UI kit built on Material UI and Emotion, the DIGITEXPERT API resources in NestJS and MongoDB, and a web scraping platform in Python with Scrapy and RabbitMQ to move the processing off the request path.",
      ],
    },
    stack: ["Angular", "NestJS", "TypeScript", "Python", "MongoDB"],
  },
];

// TODO: put numbers on the impact of each role.
