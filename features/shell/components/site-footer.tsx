import { useTranslations } from "next-intl";

import { AbidjanClock } from "./abidjan-clock";
import { MusicPlayer } from "./music-player";
import { PaletteTrigger } from "./palette-trigger";
import { CopyEmail } from "@/components/copy-email";
import { TextLink } from "@/components/ui/text-link";
import { footerChannels } from "@/data/contact";
import type { PaletteEntry } from "../models/palette-entries";

interface SiteFooterProps {
  /** Built on the server — the palette island never reads the filesystem. */
  paletteEntries: readonly PaletteEntry[];
}

/**
 * Site footer: where to reach me, the hour in Abidjan, and the ⌘K hint. Server
 * Component — only the clock, the copy button and the palette are islands.
 */
export function SiteFooter({ paletteEntries }: SiteFooterProps) {
  const t = useTranslations("Footer");

  return (
    <div className="container-page">
      <footer
        data-noprint
        className="text-meta text-muted-foreground border-border-token mt-24 flex flex-col gap-4.5 border-t pt-6 pb-12"
      >
        <ul className="flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0 pointer-coarse:gap-y-5">
          {footerChannels.map((channel) => (
            <li key={channel.label}>
              <TextLink
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                className="-my-2.5 py-2.5"
              >
                {channel.label}
                {channel.external ? (
                  <span aria-hidden className="ml-0.5 text-[0.85em]">
                    ↗
                  </span>
                ) : null}
              </TextLink>
            </li>
          ))}
          <li>
            <CopyEmail label={t("email")} />
          </li>
        </ul>

        {/* Le lecteur tient sa propre ligne : son rail de progression et sa
            playlist dépliante occupent toute la largeur de la colonne. */}
        <MusicPlayer />

        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <AbidjanClock />
          <PaletteTrigger entries={paletteEntries} />
        </div>
      </footer>
    </div>
  );
}
