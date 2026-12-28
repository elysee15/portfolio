import { useLocale, useTranslations } from "next-intl";

import { UNDERLINE } from "@/components/ui/text-link";
import { cvPdf } from "@/data/cv";

import { PrintButton } from "./print-button";

/** Download and print. A language without its own PDF gets printing alone. */
export function CvActions() {
  const t = useTranslations("Cv");
  const pdf = cvPdf[useLocale()];

  return (
    <div
      data-noprint
      className="text-meta text-muted-foreground flex items-baseline justify-end gap-5"
    >
      {pdf ? (
        // A plain anchor: `next/link` would prefetch the PDF as a route.
        <a href={pdf} download className={UNDERLINE}>
          {t("download")}
        </a>
      ) : null}
      <PrintButton />
    </div>
  );
}
