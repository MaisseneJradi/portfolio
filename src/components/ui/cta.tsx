import { cva, type VariantProps } from "class-variance-authority";

/** Pill-shaped call-to-action styles shared by links and buttons. */
export const ctaVariants = cva(
  "group/cta inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-300 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-brand-foreground shadow-[0_0_0_0_var(--brand)] hover:shadow-[0_0_0_6px_color-mix(in_oklab,var(--brand)_22%,transparent)]",
        outline: "border border-input bg-background/40 backdrop-blur-sm hover:border-foreground/40 hover:bg-muted",
        ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
      },
      size: {
        default: "h-11 px-6 text-sm",
        sm: "h-9 px-4 text-sm",
        icon: "size-9",
        "icon-lg": "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export type CtaVariants = VariantProps<typeof ctaVariants>;
