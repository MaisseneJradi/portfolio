"use client";

import { ArrowUp, Mail } from "lucide-react";
import { contact, identity, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";

export function Footer() {
  const t = useT();
  const links = [
    { href: `mailto:${contact.email}`, label: t(ui.contact.labels.email), icon: Mail },
    { href: contact.linkedin, label: t(ui.contact.labels.linkedin), icon: LinkedInIcon },
    ...(contact.github ? [{ href: contact.github, label: t(ui.contact.labels.github), icon: GitHubIcon }] : []),
  ];

  return (
    <footer className="border-t">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-foreground">
            © {identity.firstName} {identity.lastName}
          </p>
          <p className="mt-1">{t(ui.footer.builtWith)}</p>
        </div>
        <div className="flex items-center gap-2">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex size-9 items-center justify-center rounded-full border transition-colors hover:border-foreground/40 hover:text-foreground"
            >
              <Icon className="size-4" />
            </a>
          ))}
          <a
            href="#top"
            aria-label={t(ui.a11y.backToTop)}
            className="ml-2 inline-flex size-9 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-brand hover:text-brand-foreground"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
