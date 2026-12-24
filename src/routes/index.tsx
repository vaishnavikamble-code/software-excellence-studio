import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import aboutImg from "@/assets/about-illustration.webp.asset.json";
import heroImg from "@/assets/hero-illustration.webp.asset.json";
import { CtaPanel, IconTile, SectionHeading, Testimonials } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { advantages, aiSolutions, caseStudies, offerings } from "@/lib/site-data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo(
      "Xsemble by Acism | Blueprint-led Software Development",
      "Custom application development, modernization, consulting and AI solutions from Acism, delivered with a guarantee of success and a 5-year warranty.",
    ),
  }),
  component: Index,
});

const readMore =
  "inline-flex items-center gap-1.5 font-semibold text-primary transition-colors hover:text-primary-hover [&_svg]:size-4 [&_svg]:transition-transform hover:[&_svg]:translate-x-1";

const advTints = [
  { card: "bg-lavender-bg", icon: "text-blue" },
  { card: "bg-teal-soft", icon: "text-teal" },
  { card: "bg-blue-soft", icon: "text-blue" },
  { card: "bg-warm-soft", icon: "text-teal" },
];
const offeringTones = ["primary", "blue", "teal"] as const;
const offeringTints = ["bg-lavender-bg", "bg-blue-soft", "bg-card"];
const caseAccents = [
  { bar: "bg-teal", tag: "bg-teal-soft text-teal" },
  { bar: "bg-blue", tag: "bg-blue-soft text-blue" },
  { bar: "bg-primary", tag: "bg-primary-soft text-primary" },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-card">
        <div className="pointer-events-none absolute inset-0 bg-hero" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-6 top-10 hidden size-44 bg-dots opacity-60 lg:block"
          aria-hidden="true"
        />
        <div className="container-site relative grid items-center gap-10 pb-28 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-36 lg:pt-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground shadow-xs">
              <span className="size-2 rounded-full bg-teal" aria-hidden="true" />
              Blueprint-led Software Development
            </p>
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              Software built to <span className="text-primary">succeed</span>, and to stand the{" "}
              <span className="text-teal">test of time</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Acism designs, builds and modernizes business-critical software from a visual
              blueprint. You see exactly how it works, and we back it with a guarantee of success
              and a 5-year warranty.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="xl">
                <Link to="/services">
                  Explore Our Services <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base font-medium text-foreground">
              {["Guarantee of success", "5-year warranty", "Always-current visual model"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <Check className="size-4 text-teal" strokeWidth={3} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="card-premium overflow-hidden p-3 sm:p-5">
              <img
                src={heroImg.url}
                alt="Illustration of a software blueprint with connected components on a laptop"
                width={1200}
                height={900}
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section aria-label="Why Acism" className="relative z-10 -mt-20 lg:-mt-24">
        <div className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => (
            <Link
              key={a.id}
              to="/approach"
              hash={a.id === "unique" ? "blueprint" : a.id}
              className={`card-premium card-lift flex flex-col p-6 ${advTints[i]?.card ?? ""}`}
            >
              <span
                className={`inline-flex size-14 items-center justify-center rounded-xl bg-card shadow-xs ${advTints[i]?.icon ?? "text-primary"}`}
              >
                <a.icon className="size-7" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-foreground">{a.title}</h2>
              <p className="mt-2 text-base text-muted-foreground">{a.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-20 lg:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="card-premium overflow-hidden p-3 sm:p-5">
            <img
              src={aboutImg.url}
              alt="Illustration of software components assembled like building blocks beside a blueprint"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="About the company"
              title="Software Development at Acism"
            />
            <p className="mt-5 text-lg text-muted-foreground">
              <strong className="font-semibold text-foreground">Acism = Ace + ism.</strong> The name
              ‘Acism’ is a combination of the words ‘Ace’ and ‘ism’. It stands for a philosophy
              centered around excellence.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              In the software world, excellence is about developing software that stands the test of
              time. This means that:
            </p>
            <ul className="mt-6 space-y-3.5">
              {[
                "It does exactly what the business needs, without compromise.",
                "It stays easy to understand, enhance and maintain for years.",
                "Its working is transparent through an up-to-date visual model.",
                "It is delivered with a guarantee and protected by a warranty.",
              ].map((b) => (
                <li key={b} className="flex gap-3 text-base text-foreground">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-soft">
                    <Check className="size-3.5 text-teal" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <Button asChild size="xl" className="mt-8">
              <Link to="/about">
                Learn More <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="border-y border-border bg-warm-soft py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we do"
            title="Our Offerings"
            text="Discover how Acism helps businesses achieve excellence through tailored solutions."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {offerings.map((o, i) => (
              <article
                key={o.id}
                className={`card-premium card-lift flex flex-col p-8 ${offeringTints[i] ?? ""}`}
              >
                <IconTile icon={o.icon} tone={offeringTones[i] ?? "primary"} plain={i < 2} />
                <h3 className="mt-6 text-2xl font-semibold text-foreground">{o.title}</h3>
                <p className="mt-3 flex-1 text-base text-muted-foreground">{o.text}</p>
                <Link to="/services" hash={o.id} className={`${readMore} mt-6`}>
                  Read More <ArrowRight />
                  <span className="sr-only"> about {o.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="bg-navy-glow py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            onDark
            eyebrow="Intelligent systems"
            title="AI & Generative AI Solutions"
            text="Helping businesses build intelligent systems using Artificial Intelligence, Machine Learning, and Large Language Models."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiSolutions.map((s) => (
              <article key={s.id} className="card-on-navy p-7">
                <IconTile icon={s.icon} tone="onNavy" />
                <h3 className="mt-5 text-xl font-semibold text-on-navy">{s.title}</h3>
                <p className="mt-2.5 text-base text-on-navy-muted">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Need help */}
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <CtaPanel
            variant="light"
            title="Need help choosing the right solution?"
            text="Talk to our experts and get clear direction on which services best fit your needs."
          />
        </div>
      </section>

      {/* Case studies */}
      <section className="border-y border-border bg-blue-soft py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Case studies"
            title="Our Sample Engagements"
            text="Explore how we have helped clients across industries with innovative solutions and measurable results."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((c, i) => (
              <article
                key={c.id}
                className="card-premium card-lift relative flex flex-col overflow-hidden p-7"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1 ${caseAccents[i % 3]?.bar ?? "bg-teal"}`}
                  aria-hidden="true"
                />
                <span
                  className={`self-start rounded-full px-3 py-1 text-sm font-semibold ${caseAccents[i % 3]?.tag ?? ""}`}
                >
                  {c.tag}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2.5 flex-1 text-base text-muted-foreground">{c.text}</p>
                <Link to="/case-studies" hash={c.id} className={`${readMore} mt-5`}>
                  Read More <ArrowRight />
                  <span className="sr-only"> about {c.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-lavender-bg py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" />
          <Testimonials />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <CtaPanel
            title="Ready to Carve Out Your Success Story with Us?"
            text="Let us talk about how our software can catapult your business into a different orbit."
          />
        </div>
      </section>
    </>
  );
}
