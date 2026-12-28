/**
 * The printable CV, minus the experience — that one already lives in
 * `data/experience.ts` and is read from there rather than duplicated.
 */

import type { Localized } from "@/i18n/localized";

export interface Degree {
  id: string;
  school: string;
  title: Localized;
  /** `null` until the years are confirmed — the page leaves them out. */
  years: string | null;
}

/** Most recent first. */
export const education: readonly Degree[] = [
  {
    id: "agitel",
    school: "AGITEL",
    title: {
      fr: "Licence professionnelle",
      en: "Professional bachelor’s degree",
    },
    years: "2019–2020",
  },
  {
    id: "groupe-loko",
    school: "Groupe Loko",
    title: { fr: "BTS", en: "Two-year technical diploma" },
    years: "2018–2019",
  },
];

export interface Course {
  id: string;
  title: string;
  desc: Localized;
  year: string;
  href: string;
}

// TODO: add the other courses (title, provider, year, link).
export const courses: readonly Course[] = [
  {
    id: "hello-github-actions",
    title: "Hello GitHub Actions",
    desc: {
      fr: "Exercice GitHub Skills : un workflow qui commente chaque nouvelle pull request.",
      en: "GitHub Skills exercise: a workflow that comments on every new pull request.",
    },
    year: "2026",
    href: "https://github.com/elysee15/skills-hello-github-actions",
  },
];

export interface StackGroup {
  label: Localized;
  items: string;
}

/** Grouped the way the CV reads them, not the way npm installs them. */
export const stackGroups: readonly StackGroup[] = [
  {
    label: { fr: "Langages", en: "Languages" },
    items: "TypeScript, JavaScript, Python, HTML, CSS",
  },
  {
    label: { fr: "Frameworks", en: "Frameworks" },
    items: "React, Next.js, Remix, Angular, Vue",
  },
  {
    label: { fr: "Backend", en: "Backend" },
    items: "NestJS, Express, Hapi, tRPC",
  },
  {
    label: { fr: "Styles et animation", en: "Styling and motion" },
    items: "Tailwind CSS, Motion, Material UI, Emotion",
  },
  {
    label: { fr: "État", en: "State" },
    items: "TanStack Query, Redux, NgRx, NGXS, MobX",
  },
  {
    label: { fr: "Tests", en: "Testing" },
    items: "Vitest, Playwright, Storybook",
  },
  {
    label: { fr: "CI/CD et cloud", en: "CI/CD and cloud" },
    items: "GitLab CI, GitHub Actions, AWS, Vercel",
  },
];

/** Served from `public/`, printed from `/cv`: print them again when its content changes. */
export const cvPdf: Partial<Localized> = {
  fr: "/cv-elysee-bleu-fr.pdf",
  en: "/cv-elysee-bleu-en.pdf",
};

export const cvRole: Localized = {
  fr: "Développeur Frontend Senior à Abidjan, Côte d’Ivoire",
  en: "Senior Frontend Developer in Abidjan, Côte d’Ivoire",
};
