import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import aboutImg from "@/assets/about-illustration.webp.asset.json";
import { CtaPanel, IconTile, PageHero, SectionHeading, Testimonials } from "@/components/site/Sections";
import { seo } from "@/lib/seo";
import { advantages, company } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo(
      "About Acism | Xsemble by Acism",
      "Acism = Ace + ism: a philosophy centered around excellence in software development.",
    ),
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Software Development at Acism"
        text="Acism = Ace + ism. A philosophy centered around excellence."
      />
      <section id="about" className="scroll-mt-24 py-16 lg:py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Who we are" title={company.legalName} />
            <p className="mt-5 text-lg text-muted-foreground">
              The name ‘Acism’ is a combination of the words ‘Ace’ and ‘ism’. It stands for a
              philosophy centered around excellence.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              In the software world, excellence is about developing software that stands the test of
              time. We build tailor-made applications, re-engineer legacy systems and turn around
              difficult software projects for businesses that depend on their software.
            </p>
            <ul className="mt-6 space-y-3.5">
              {[
                "Tailor-made software, made with guarantee",
                "Legacy applications re-engineered for a new life",
                "Guidance on execution and technology strategy",
              ].map((b) => (
                <li key={b} className="flex gap-3 text-base text-foreground">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan-soft">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-premium overflow-hidden p-3 sm:p-5">
            <img
              src={aboutImg.url}
              alt="Illustration of software components assembled like building blocks beside a blueprint"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>
      <section id="philosophy" className="scroll-mt-24 border-y border-border bg-warm-soft py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our philosophy"
            title="What excellence means to us"
            text="Four commitments shape every engagement we take on."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((a, i) => (
              <article key={a.id} className="card-premium card-lift p-6">
                <IconTile icon={a.icon} tone={i % 2 === 1 ? "teal" : "blue"} />
                <h3 className="mt-5 text-xl font-semibold text-foreground">{a.title}</h3>
                <p className="mt-2 text-base text-muted-foreground">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="testimonials" className="scroll-mt-24 bg-lavender-bg py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Testimonials" title="What Our Clients Say" />
          <Testimonials />
        </div>
      </section>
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
