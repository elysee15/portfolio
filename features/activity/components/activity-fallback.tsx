import { getTranslations } from "next-intl/server";

/**
 * Streaming placeholder. Holds roughly the height of seven cell rows so the
 * footer below doesn't jump when the calendar lands — no pulse: the wait is
 * one network round trip, and nothing on the site animates while idle.
 */
export async function ActivityFallback() {
  const t = await getTranslations("Home");

  return (
    <section aria-busy className="flex flex-col gap-4">
      <h2 className="text-heading">{t("activity")}</h2>
      <div className="bg-foreground/8 rounded-xs h-20" />
    </section>
  );
}
