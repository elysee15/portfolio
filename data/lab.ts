/**
 * The Lab page: what I build and learn outside the job. Personal projects come
 * from `data/projects.ts` — this file owns only the two groups that have no
 * other home yet, and the copy that says so out loud.
 *
 * Prose is `Localized`, like `projects.ts`: the page reads `[locale]` and never
 * decides a language itself. A group with no items is not rendered.
 */

import type { Localized } from "@/i18n/localized";

export interface LabItem {
  id: string;
  name: string;
  desc: Localized;
  meta: string;
  href?: string;
}

export interface LabGroupData {
  id: "formations" | "autres";
  title: Localized;
  desc: Localized;
  items: readonly LabItem[];
}

export const labIntro: Localized = {
  fr: "Ce que je construis et apprends en dehors de mon poste : projets personnels, missions freelance, formations et le reste.",
  en: "What I build and learn outside my job: personal projects, freelance work, training and the rest.",
};

/** The personal-projects group, filled from `projects.ts`. */
// TODO: say for each project whether it is personal or freelance work for a client.
export const labPersonal: { title: Localized } = {
  title: {
    fr: "Projets personnels et freelance",
    en: "Personal and freelance projects",
  },
};

export const labGroups: readonly LabGroupData[] = [
  {
    id: "formations",
    title: { fr: "Formations", en: "Training" },
    desc: {
      fr: "Formations suivies en autonomie.",
      en: "Courses taken on my own.",
    },
    // TODO: add the other courses (title, provider, year, link).
    items: [
      {
        id: "hello-github-actions",
        name: "Hello GitHub Actions",
        desc: {
          fr: "Exercice GitHub Skills : un workflow qui commente chaque nouvelle pull request.",
          en: "GitHub Skills exercise: a workflow that comments on every new pull request.",
        },
        meta: "2026",
        href: "https://github.com/elysee15/skills-hello-github-actions",
      },
    ],
  },
  {
    id: "autres",
    title: { fr: "Autres", en: "Other" },
    desc: {
      fr: "Open source, talks, side projects et expérimentations.",
      en: "Open source, talks, side projects and experiments.",
    },
    items: [
      {
        id: "brvm-trader",
        name: "BRVM Trader",
        desc: {
          fr: "Plugin Claude Code pour analyser les actions de la BRVM et se former à la bourse.",
          en: "Claude Code plugin for analysing stocks on the BRVM, West Africa’s regional exchange, and learning to invest.",
        },
        meta: "2026",
        href: "https://github.com/elysee15/financial-analyst",
      },
    ],
  },
];
