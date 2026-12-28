import { useTranslations } from "next-intl";

import { CopyEmail } from "@/components/copy-email";
import { TextLink } from "@/components/ui/text-link";
import { contact } from "@/data/contact";

/** The direct ways to reach me: nothing to fill in, nothing sent from the site. */
export function ContactChannels() {
  const t = useTranslations("Contact");

  return (
    <dl className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <dt className="text-meta text-muted-foreground">{t("email")}</dt>
        <dd className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <TextLink href={`mailto:${contact.email}`} className="-my-2.5 py-2.5">
            {contact.email}
          </TextLink>
          <span className="text-meta text-muted-foreground">
            <CopyEmail label={t("copy")} />
          </span>
        </dd>
      </div>

      <div className="flex flex-col gap-1.5">
        <dt className="text-meta text-muted-foreground">LinkedIn</dt>
        <dd>
          <TextLink href={contact.linkedin} target="_blank" className="-my-2.5 py-2.5">
            {contact.linkedinLabel}
            <span aria-hidden className="ml-0.5 text-[0.85em]">
              ↗
            </span>
          </TextLink>
        </dd>
      </div>
    </dl>
  );
}
