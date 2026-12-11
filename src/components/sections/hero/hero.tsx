"use client";

import { ArrowDown, ArrowRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { contact, identity, ui } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { ctaVariants } from "@/components/ui/cta";
import { Magnetic } from "@/components/ui/magnetic";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { NeuralField } from "@/components/sections/hero/neural-field";
import { Portrait } from "@/components/sections/hero/portrait";

export function Hero() {
  const t = useT();
  const socials = [
    { href: contact.linkedin, label: t(ui.contact.labels.linkedin), icon: LinkedInIcon },
    ...(contact.github ? [{ href: contact.github, label: t(ui.contact.labels.github), icon: GitHubIcon }] : []),
    { href: `mailto:${contact.email}`, label: `${t(ui.contact.labels.email)} — ${contact.email}`, icon: Mail },
    ...(contact.phone.public
      ? [{ href: `tel:${contact.phone.value.replace(/\s/g, "")}`, label: `${t(ui.contact.labels.phone)} — ${contact.phone.value}`, icon: Phone }]
      : []),
  ];

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate flex items-start overflow-hidden pt-24 pb-24 lg:min-h-svh lg:items-center lg:pb-28">
      <div aria-hidden className="bg-grid absolute inset-0 -z-20 opacity-70" />
      <NeuralField className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-b from-transparent to-background" />

      {/*
        Named areas keep a single portrait in the DOM:
        phones   → badge on top, name + small photo side by side, then the rest;
        desktop  → text on the left, photo spanning the right column.
      */}
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 [grid-template-areas:'badge_badge'_'name_photo'_'rest_rest'] sm:gap-x-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-x-12 lg:[grid-template-areas:'badge_photo'_'name_photo'_'rest_photo'] xl:grid-cols-[minmax(0,1fr)_21rem]">
        <p className="animate-rise mb-7 inline-flex items-center gap-2.5 justify-self-start rounded-full border bg-background/60 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase backdrop-blur-sm [grid-area:badge] lg:mb-8 lg:self-end">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          {t(ui.hero.available)}
        </p>

        <h1
          id="hero-heading"
          className="font-display text-[clamp(3.25rem,15vw,7.5rem)] leading-[0.82] tracking-[-0.03em] [grid-area:name] lg:text-[clamp(4rem,11vw,10rem)]"
        >
          {identity.firstName}
          <br />
          <span className="italic">{identity.lastName}</span>
          <span className="text-brand">.</span>
        </h1>

        <Portrait className="animate-rise w-28 [grid-area:photo] sm:w-40 lg:w-full" />

        <div className="min-w-0 [grid-area:rest] lg:self-start">
          <p className="animate-rise mt-7 max-w-2xl font-mono text-[11px] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase lg:mt-8 lg:text-xs lg:tracking-[0.16em]" style={{ animationDelay: "120ms" }}>
            {t(identity.headline)}
          </p>

          <p className="animate-rise mt-4 max-w-2xl text-lg leading-snug text-balance md:text-2xl lg:mt-5" style={{ animationDelay: "200ms" }}>
            {t(identity.tagline)}
          </p>

          <div className="animate-rise mt-8 flex flex-wrap items-center gap-3 lg:mt-10" style={{ animationDelay: "280ms" }}>
            <Magnetic>
              <a href="#projects" className={ctaVariants()}>
                {t(ui.hero.viewProjects)}
                <ArrowRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
              </a>
            </Magnetic>
            {identity.cvPath && (
              <Magnetic>
                <a href={t(identity.cvPath)} download className={ctaVariants({ variant: "outline" })}>
                  <Download />
                  {t(ui.hero.downloadCv)}
                </a>
              </Magnetic>
            )}
            {/* Contact icons stay together: on narrow screens the whole row wraps, never a lone icon. */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                  className={ctaVariants({ variant: "outline", size: "icon-lg" })}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page absolute inset-x-0 bottom-8 flex items-end justify-between font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
        <a href="#about" className="group inline-flex items-center gap-2 transition-colors hover:text-foreground">
          <ArrowDown className="size-3.5 motion-safe:animate-bounce" />
          {t(ui.hero.scroll)}
        </a>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-3.5" />
          {t(identity.location)}
        </span>
      </div>
    </section>
  );
}
