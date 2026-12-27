"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

/** Printing is a browser action; the CV page itself stays a Server Component. */
export function PrintButton() {
  const t = useTranslations("Cv");

  return (
    <Button variant="link" onClick={() => window.print()}>
      {t("print")}
    </Button>
  );
}
