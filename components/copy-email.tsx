"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { contact } from "@/data/contact";

const RESET_MS = 1600;

interface CopyEmailProps {
  /** The visible text at rest, already translated. */
  label: string;
}

/**
 * Copies the email address. Both labels stay in the DOM, stacked in one grid
 * cell and crossfaded — the button never changes width, so its row does
 * not reflow mid-copy (better-ui § 7).
 */
export function CopyEmail({ label }: CopyEmailProps) {
  const t = useTranslations("CopyEmail");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const button = useRef<HTMLButtonElement>(null);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      // Insecure context or a browser without the async clipboard: the old way
      // still works, and a silent no-copy would be worse than a hidden input.
      const field = document.createElement("textarea");
      field.value = contact.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      const done = document.execCommand("copy");
      field.remove();
      // Selecting the field took the focus away.
      button.current?.focus();
      if (!done) return;
    }

    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), RESET_MS);
  }, []);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={copy}
        title={contact.email}
        aria-label={t("action", { email: contact.email })}
        className="decoration-subtle hover:decoration-fg -my-2.5 inline-grid py-2.5 underline decoration-1 underline-offset-[3px] transition-[text-decoration-color] duration-fast ease-out"
      >
        <span
          className="col-start-1 row-start-1 transition-opacity duration-base ease-out"
          style={{ opacity: copied ? 0 : 1 }}
        >
          {label}
        </span>
        <span
          aria-hidden
          className="text-foreground col-start-1 row-start-1 transition-opacity duration-base ease-out"
          style={{ opacity: copied ? 1 : 0 }}
        >
          {t("copied")}
        </span>
      </button>

      <span role="status" className="sr-only">
        {copied ? t("status") : ""}
      </span>
    </>
  );
}
