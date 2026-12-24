import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { testimonials, type Feature } from "@/lib/site-data";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  onDark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] ${onDark ? "text-cyan" : "text-teal"}`}
        >
          <span className="h-0.5 w-6 rounded-full bg-cyan" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-bold sm:text-4xl ${onDark ? "text-on-navy" : "text-foreground"}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-lg ${onDark ? "text-on-navy-muted" : "text-muted-foreground"}`}>{text}</p>
      )}
    </div>
  );
}

export type Tone = "primary" | "cyan" | "blue" | "teal" | "onNavy";

const tileText: Record<Tone, string> = {
  primary: "text-primary",
  cyan: "text-teal",
  blue: "text-blue",
  teal: "text-teal",
  onNavy: "text-cyan",
};

const tileTones: Record<Tone, string> = {
  primary: "bg-primary-soft text-primary",
  cyan: "bg-cyan-soft text-teal",
  blue: "bg-blue-soft text-blue",
  teal: "bg-teal-soft text-teal",
  onNavy: "bg-navy-deep text-cyan border border-navy-line",
};

export function IconTile({
  icon: Icon,
  tone = "primary",
  plain = false,
}: {
  icon: Feature["icon"];
  tone?: Tone;
  /** White tile for use on tinted cards. */
  plain?: boolean;
}) {
  return (
    <span
      className={`inline-flex size-14 shrink-0 items-center justify-center rounded-xl ${plain ? `bg-card shadow-xs ${tileText[tone]}` : tileTones[tone]}`}
    >
      <Icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-card">
      <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
      <div className="container-site relative py-14 sm:py-20">
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-teal">
          <span className="h-0.5 w-6 rounded-full bg-cyan" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-bold text-foreground sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

export function CtaPanel({
  title,
  text,
  children,
  variant = "dark",
}: {
  title: string;
  text: string;
  children?: ReactNode;
  variant?: "dark" | "light";
}) {
  const dark = variant === "dark";
  return (
    <div
      className={`relative overflow-hidden rounded-[calc(var(--radius)+4px)] p-8 sm:p-12 ${
        dark ? "bg-navy-glow shadow-card" : "card-premium"
      }`}
    >
      {dark ? (
        <span className="absolute inset-x-0 top-0 h-1 bg-teal" aria-hidden="true" />
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
      )}
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className={`text-2xl font-bold sm:text-3xl ${dark ? "text-on-navy" : "text-foreground"}`}>
            {title}
          </h2>
          <p className={`mt-3 text-lg ${dark ? "text-on-navy-muted" : "text-muted-foreground"}`}>
            {text}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          {children ?? (
            <Button
              asChild
              size="xl"
              className={dark ? "ring-1 ring-primary-light/40" : ""}
            >
              <Link to="/contact">
                Contact Us <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const t = testimonials[index] ?? testimonials[0];
  if (!t) return null;
  const go = (d: number) => setIndex((i) => (i + d + total) % total);

  return (
    <div className="mx-auto mt-12 max-w-4xl">
      <figure className="card-premium relative p-8 sm:p-12" aria-live="polite">
        <Quote className="size-10 text-teal" aria-hidden="true" />
        <blockquote className="mt-5 text-lg leading-relaxed text-foreground sm:text-xl">
          “{t.quote}”
        </blockquote>
        <figcaption className="mt-7 flex items-center gap-4 border-t border-border pt-6">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-blue-soft font-display text-lg font-bold text-blue">
            {t.name.charAt(0)}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold text-foreground">{t.name}</span>
            <span className="block text-base text-muted-foreground">
              {t.org}
              {t.country ? `, ${t.country}` : ""}
            </span>
          </span>
        </figcaption>
      </figure>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-blue shadow-xs transition-colors hover:border-blue hover:bg-blue-soft"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2.5 bg-input hover:bg-muted-foreground"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-blue shadow-xs transition-colors hover:border-blue hover:bg-blue-soft"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
