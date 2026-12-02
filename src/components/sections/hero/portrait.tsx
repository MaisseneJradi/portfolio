"use client";

import { identity } from "@/data/profile";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Transparent cut-out portrait, no frame. The source photo is cropped at the
 * arms and the bottom, so those edges are faded into the page with a mask
 * (bottom fade intersected with soft left/right fades).
 */
const fadeMask = {
  maskImage:
    "linear-gradient(to bottom, #000 62%, transparent 96%), linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to bottom, #000 62%, transparent 96%), linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%)",
  WebkitMaskComposite: "source-in",
} as const;

export function Portrait({ className }: { className?: string }) {
  const t = useT();
  const photo = identity.photo;
  if (!photo) return null;

  return (
    <figure className={cn("relative", className)}>
      {/* Static export: next/image would ship the same file without a srcset, so a plain img is used. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        srcSet={photo.srcSet}
        sizes="(min-width: 1280px) 21rem, (min-width: 1024px) 19rem, (min-width: 640px) 10rem, 7rem"
        width={photo.width}
        height={photo.height}
        alt={t(photo.alt)}
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="h-auto w-full select-none"
        style={fadeMask}
      />
    </figure>
  );
}
