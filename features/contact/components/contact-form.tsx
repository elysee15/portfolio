"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/data/contact";

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Messages are passed in so the rule stays pure and the copy stays translated. */
function validate(
  name: string,
  email: string,
  message: string,
  messages: Required<Errors>,
): Errors {
  const errors: Errors = {};

  if (!name.trim()) errors.name = messages.name;
  if (!EMAIL.test(email.trim())) errors.email = messages.email;
  if (!message.trim()) errors.message = messages.message;

  return errors;
}

/**
 * No backend: the form composes a `mailto:` and hands it to the visitor's mail
 * client. Nothing is sent anywhere, so there is nothing to store or to leak.
 */
export function ContactForm() {
  const t = useTranslations("Contact");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();

    const found = validate(name, email, message, {
      name: t("errorName"),
      email: t("errorEmail"),
      message: t("errorMessage"),
    });
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setSent(false);
      return;
    }

    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      t("subject", { name }),
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      onSubmit={submit}
      onKeyDown={(event) => {
        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) submit(event);
      }}
      className="flex flex-col gap-6"
      noValidate
    >
      <Field label={t("name")} error={errors.name}>
        <Input autoComplete="name" value={name} onValueChange={setName} />
      </Field>

      <Field label={t("email")} error={errors.email}>
        <Input type="email" autoComplete="email" value={email} onValueChange={setEmail} />
      </Field>

      <Field label={t("message")} error={errors.message}>
        <Textarea value={message} onValueChange={setMessage} />
      </Field>

      <Button type="submit" className="self-start">
        {t("send")}
      </Button>

      <p role="status" className="text-meta text-muted-foreground">
        {sent ? t("sent") : ""}
      </p>
    </form>
  );
}
