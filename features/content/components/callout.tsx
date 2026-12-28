import { getTranslations } from "next-intl/server";

interface CalloutProps {
  /** Changes the label, never the hue — the scale has no accent color. */
  variant?: "note" | "avertissement";
  children: React.ReactNode;
}

export async function Callout({ variant = "note", children }: CalloutProps) {
  const t = await getTranslations("Content");

  return (
    <aside
      role="note"
      className="bg-hover border-border-token my-8 flex flex-col gap-2 rounded-md border p-4"
    >
      <p className="not-prose text-meta text-muted-foreground">{t(variant)}</p>
      <div className="[&>p:first-child]:mt-0 [&>p:last-child]:mb-0">{children}</div>
    </aside>
  );
}
