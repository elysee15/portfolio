import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { IllustrationSlot } from "@/features/shell/components/illustration-slot";
import { PostList } from "@/features/content/components/post-list";
import { getEntries } from "@/server/content-loader";
import { buildPageMetadata } from "@/features/seo/models/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Blog");
  const locale = await getLocale();
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/blog",
    locale,
  });
}

export default async function BlogIndexPage() {
  const t = await getTranslations("Blog");
  const locale = await getLocale();
  const entries = await getEntries("blog", locale);

  return (
    <div className="container-page">
      <div className="layout-reading pt-10 pb-24 sm:pt-18">
        <main id="contenu" tabIndex={-1} className="flex flex-col gap-8 outline-none">
          <h1 className="text-display">{t("title")}</h1>
          <PostList posts={entries} basePath="/blog" />
        </main>

        <aside className="hidden lg:block">
          <IllustrationSlot />
        </aside>
      </div>
    </div>
  );
}
