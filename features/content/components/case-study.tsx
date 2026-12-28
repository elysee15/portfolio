import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ViewTransition } from "react";

import { TranslationNotice } from "./translation-notice";
import { TextLink } from "@/components/ui/text-link";
import type { ProjetMeta } from "@/models/content/types";

interface CaseStudyProps {
  meta: ProjetMeta;
  children: React.ReactNode;
}

/** Detail shell for `/projets/[slug]`: the facts first, then the write-up. */
export async function CaseStudy({ meta, children }: CaseStudyProps) {
  const t = await getTranslations("Content");

  return (
    <article lang={meta.locale}>
      <header className="mb-12 flex flex-col gap-6">
        <TranslationNotice fallbackFrom={meta.fallbackFrom} />

        <ViewTransition name={`projets-${meta.slug}`} share="title-morph" default="none">
          {/* Shrink-wrapped so the morph scales the text, not the full column. */}
          <h1 className="text-display w-fit">{meta.title}</h1>
        </ViewTransition>

        {meta.cover ? (
          <Image
            src={meta.cover.src}
            alt={meta.cover.alt}
            width={meta.cover.width}
            height={meta.cover.height}
            priority
            className="border-border-token w-full rounded-md border"
          />
        ) : null}

        <dl className="text-meta flex flex-col gap-2">
          <div className="flex gap-4">
            <dt className="text-muted-foreground w-24 shrink-0">{t("role")}</dt>
            <dd>{meta.role}</dd>
          </div>
          <div className="flex gap-4">
            <dt className="text-muted-foreground w-24 shrink-0">{t("year")}</dt>
            <dd>{meta.year}</dd>
          </div>
          <div className="flex gap-4">
            <dt className="text-muted-foreground w-24 shrink-0">{t("stack")}</dt>
            <dd>{meta.stack.join(", ")}</dd>
          </div>
          {meta.url ? (
            <div className="flex gap-4">
              <dt className="text-muted-foreground w-24 shrink-0">{t("online")}</dt>
              <dd>
                <TextLink href={meta.url} target="_blank">
                  {meta.url}
                </TextLink>
              </dd>
            </div>
          ) : null}
          {meta.repo ? (
            <div className="flex gap-4">
              <dt className="text-muted-foreground w-24 shrink-0">{t("code")}</dt>
              <dd>
                <TextLink href={meta.repo} target="_blank">
                  {meta.repo}
                </TextLink>
              </dd>
            </div>
          ) : null}
        </dl>
      </header>
      {children}
    </article>
  );
}
