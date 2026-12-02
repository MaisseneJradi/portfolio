"use client";

import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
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
  ];

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate flex min-h-svh items-center overflow-hidden pt-20 pb-24 lg:pt-24 lg:pb-28">
      <div aria-hidden className="bg-grid absolute inset-0 -z-20 opacity-70" />
      <NeuralField className="absolute inset-0 -z-10 size-full" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-linear-to-b from-transparent to-background" />

      <div className="container-page grid grid-cols-1 items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[minmax(0,1fr)_21rem]">
        <Portrait className="animate-rise mx-auto w-48 sm:w-56 lg:order-last lg:mx-0 lg:w-full" />

        <div className="min-w-0 text-center lg:text-left">
          <p className="animate-rise mb-6 inline-flex lg:mb-8 items-center gap-2.5 rounded-full border bg-background/60 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            {t(ui.hero.available)}
          </p>

          <h1 id="hero-heading" className="font-display text-[clamp(4rem,18vw,11rem)] leading-[0.82] lg:text-[clamp(4rem,11vw,10rem)] tracking-[-0.03em]">
            {identity.firstName}
            <br />
            <span className="italic">{identity.lastName}</span>
            <span className="text-brand">.</span>
          </h1>

          <p className="animate-rise mx-auto mt-6 max-w-sm font-mono text-[11px] leading-relaxed tracking-[0.14em] text-muted-foreground uppercase sm:max-w-2xl lg:mx-0 lg:mt-8 lg:text-xs lg:tracking-[0.16em]" style={{ animationDelay: "120ms" }}>
            {t(identity.headline)}
          </p>

          <p className="animate-rise mx-auto mt-4 max-w-md text-lg leading-snug text-balance sm:max-w-2xl md:text-2xl lg:mx-0 lg:mt-5" style={{ animationDelay: "200ms" }}>
            {t(identity.tagline)}
          </p>

          <div className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-3 lg:mt-10 lg:justify-start" style={{ animationDelay: "280ms" }}>
            <Magnetic>
              <a href="#projects" className={ctaVariants()}>
                {t(ui.hero.viewProjects)}
                <ArrowRight className="transition-transform duration-300 group-hover/cta:translate-x-0.5" />
              </a>
            </Magnetic>
            {identity.cvPath && (
              <Magnetic>
                <a href={identity.cvPath} download className={ctaVariants({ variant: "outline" })}>
                  <Download />
                  {t(ui.hero.downloadCv)}
                </a>
              </Magnetic>
            )}
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={ctaVariants({ variant: "outline", size: "icon-lg" })}
              >
                <Icon />
              </a>
            ))}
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
