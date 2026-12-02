"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { contact, identity, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { displayUrl } from "@/lib/format";
import { useCopy } from "@/hooks/use-copy";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { ctaVariants } from "@/components/ui/cta";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: Values): Field[] {
  const invalid: Field[] = [];
  if (values.name.trim().length < 2) invalid.push("name");
  if (!EMAIL_PATTERN.test(values.email.trim())) invalid.push("email");
  if (values.message.trim().length < 10) invalid.push("message");
  return invalid;
}

function mailtoHref(values: Values, subject: string) {
  const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(`${subject} — ${values.name.trim()}`)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const t = useT();
  const { copied, copy } = useCopy();
  const [errors, setErrors] = useState<Field[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const links = [
    { label: t(ui.contact.labels.email), value: contact.email, href: `mailto:${contact.email}`, icon: Mail },
    { label: t(ui.contact.labels.linkedin), value: displayUrl(contact.linkedin), href: contact.linkedin, icon: LinkedInIcon },
    ...(contact.github ? [{ label: t(ui.contact.labels.github), value: displayUrl(contact.github), href: contact.github, icon: GitHubIcon }] : []),
    ...(contact.phone.public
      ? [{ label: t(ui.contact.labels.phone), value: contact.phone.value, href: `tel:${contact.phone.value.replace(/\s/g, "")}`, icon: Phone }]
      : []),
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values: Values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    const invalid = validate(values);
    setErrors(invalid);
    if (invalid.length > 0) {
      form.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)?.focus();
      return;
    }

    const subject = t(ui.contact.subject);
    if (!contact.formEndpoint) {
      window.location.href = mailtoHref(values, subject);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, subject }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("failed");
      window.location.href = mailtoHref(values, subject);
    }
  }

  function fieldProps(field: Field) {
    const invalid = errors.includes(field);
    return {
      id: `contact-${field}`,
      name: field,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? `contact-${field}-error` : undefined,
      onChange: () => invalid && setErrors((current) => current.filter((item) => item !== field)),
    };
  }

  function fieldError(field: Field) {
    if (!errors.includes(field)) return null;
    return (
      <p id={`contact-${field}-error`} className="text-sm text-destructive">
        {t(ui.contact.errors[field])}
      </p>
    );
  }

  return (
    <Section id="contact" title={ui.contact.title}>
      <div className="grid grid-cols-1 gap-10 md:gap-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="font-display text-[1.75rem] leading-tight text-balance md:text-3xl">{t(ui.contact.intro)}</p>
          <p className="mt-4 text-muted-foreground">{t(identity.availability)}</p>

          <ul className="mt-8 border-b md:mt-10">
            {links.map(({ label, value, href, icon: Icon }) => (
              <li key={href} className="border-t">
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <Icon aria-hidden className="size-4 text-muted-foreground transition-colors group-hover:text-brand" />
                  <span className="hidden w-20 shrink-0 font-mono text-xs tracking-wider text-muted-foreground uppercase sm:inline">{label}</span>
                  <span className="min-w-0 truncate text-[15px] underline-offset-4 group-hover:underline sm:text-base">{value}</span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 border-t py-4">
              <MapPin aria-hidden className="size-4 text-muted-foreground" />
              <span className="hidden w-20 font-mono text-xs tracking-wider text-muted-foreground uppercase sm:inline">{t(ui.contact.labels.location)}</span>
              <span>{t(identity.location)}</span>
            </li>
          </ul>

          <button type="button" onClick={() => copy(contact.email)} className={ctaVariants({ variant: "outline", size: "sm", className: "mt-6" })}>
            {copied ? <Check /> : <Copy />}
            <span aria-live="polite">{copied ? t(ui.contact.copied) : t(ui.contact.copyEmail)}</span>
          </button>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form noValidate onSubmit={handleSubmit} className="space-y-5 rounded-2xl border bg-card p-5 md:space-y-6 md:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">{t(ui.contact.name)}</Label>
                <Input {...fieldProps("name")} autoComplete="name" required className="h-11" />
                {fieldError("name")}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">{t(ui.contact.email)}</Label>
                <Input {...fieldProps("email")} type="email" autoComplete="email" required className="h-11" />
                {fieldError("email")}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message">{t(ui.contact.message)}</Label>
              <Textarea {...fieldProps("message")} required rows={5} className="min-h-32 md:min-h-40" />
              {fieldError("message")}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {status === "sent" && t(ui.contact.sent)}
                {status === "failed" && t(ui.contact.failed)}
                {(status === "idle" || status === "sending") && !contact.formEndpoint && t(ui.contact.mailtoNote)}
              </p>
              <Magnetic>
                <button type="submit" disabled={status === "sending"} className={ctaVariants()}>
                  {status === "sending" ? t(ui.contact.sending) : t(ui.contact.send)}
                  <Send />
                </button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
