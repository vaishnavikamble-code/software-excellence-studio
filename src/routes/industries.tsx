import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { CtaPanel, IconTile, PageHero } from "@/components/site/Sections";
import { seo } from "@/lib/seo";
import { industries } from "@/lib/site-data";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: seo(
      "Industries | Xsemble by Acism",
      "Acism delivers software for EdTech, manufacturing, gaming, HR tech and IoT businesses.",
    ),
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Experience across industries"
        text="Explore how we have helped clients across industries with innovative solutions and measurable results."
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <article key={ind.id} id={ind.id} className="card-premium card-lift flex scroll-mt-28 flex-col p-8">
              <IconTile icon={ind.icon} tone={(["primary", "blue", "teal"] as const)[i % 3] ?? "primary"} />
              <h2 className="mt-5 text-2xl font-semibold text-foreground">{ind.title}</h2>
              <p className="mt-2.5 flex-1 text-base text-muted-foreground">{ind.text}</p>
              <Link
                to="/case-studies"
                hash={ind.caseId}
                className="mt-5 inline-flex items-center gap-1.5 font-semibold text-primary hover:text-primary-hover"
              >
                See the engagement <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="pb-16 lg:pb-20">
        <div className="container-site">
          <CtaPanel
            title="Working in a different industry?"
            text="Our blueprint-led approach adapts to any business domain. Tell us about yours."
          />
        </div>
      </section>
    </>
  );
}
