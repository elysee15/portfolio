import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

interface TextLinkProps extends React.ComponentPropsWithoutRef<"a"> {
  href?: string;
}

/**
 * The one link style on the site: 1px underline in `--subtle` at 3px offset,
 * thickening to `--fg` at 4px on hover.
 *
 * Exported on its own for the handful of controls that read as links but are
 * buttons — a `<button>` that opens the game can't be an `<a>`.
 */
export const UNDERLINE =
  "decoration-subtle hover:decoration-fg underline decoration-1 underline-offset-[3px] transition-[text-decoration-color,text-underline-offset] duration-fast ease-out hover:underline-offset-4";

/** Tells a screen reader that the link it closes opens a new window. */
export function NewWindowHint() {
  const t = useTranslations("Link");
  // The space sits outside the span: inside, it is trimmed from the accessible name.
  return (
    <>
      {" "}
      <span className="sr-only">{t("newWindow")}</span>
    </>
  );
}

/**
 * A section or a page of the site. `/api` and files have no language: the
 * proxy's matcher skips the same addresses.
 */
const INTERNAL = /^(#|\/(?!\/|api\/|[^?#]*\.))/;

/**
 * The site's link. Internal hrefs go through the locale-aware `Link`; the
 * others are left as written and get `rel="noreferrer"`.
 */
export function TextLink({
  href = "",
  className,
  children,
  ...props
}: TextLinkProps) {
  const classes = className ? `${UNDERLINE} ${className}` : UNDERLINE;

  if (INTERNAL.test(href)) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      rel="noreferrer"
      {...props}
    >
      {children}
      {props.target === "_blank" ? <NewWindowHint /> : null}
    </a>
  );
}
