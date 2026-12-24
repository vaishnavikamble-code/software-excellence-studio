import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaPanel, IconTile, PageHero, SectionHeading } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";
import { aiSolutions, offerings } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: seo(
      "Services | Xsemble by Acism",
      "Application development, modernization, consulting and AI & Generative AI solutions from Acism.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Tailored software services, delivered with a guarantee"
        text="Discover how Acism helps businesses achieve excellence through tailored solutions."
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-6">
          {offerings.map((o) => (
            <article
              key={o.id}
              id={o.id}
              className="card-premium grid scroll-mt-28 gap-6 p-8 sm:grid-cols-[auto_1fr] sm:p-10"
            >
              <IconTile icon={o.icon} />
              <div>
                <h2 className="text-2xl font-semibold text-primary sm:text-3xl">{o.title}</h2>
                <p className="mt-3 text-lg text-foreground">{o.text}</p>
                <p className="mt-3 text-base text-muted-foreground">{o.detail}</p>
                <Button asChild variant="outline" size="lg" className="mt-6 h-11 rounded-lg px-6 text-base">
                  <Link to="/contact">
                    Discuss your project <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="ai-solutions" className="scroll-mt-24 border-y border-border bg-card py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Intelligent systems"
            title="AI & Generative AI Solutions"
            text="Helping businesses build intelligent systems using Artificial Intelligence, Machine Learning, and Large Language Models."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiSolutions.map((s) => (
              <article key={s.id} className="card-premium card-lift relative overflow-hidden p-7">
                <span className="absolute inset-x-0 top-0 h-1 bg-cyan" aria-hidden="true" />
                <IconTile icon={s.icon} tone="cyan" />
                <h3 className="mt-5 text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2.5 text-base text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <CtaPanel
            title="Need help choosing the right solution?"
            text="Talk to our experts and get clear direction on which services best fit your needs."
          />
        </div>
      </section>
    </>
  );
}
