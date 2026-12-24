import { createFileRoute } from "@tanstack/react-router";

import { CtaPanel, PageHero } from "@/components/site/Sections";
import { seo } from "@/lib/seo";
import { caseStudies } from "@/lib/site-data";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: seo(
      "Case Studies | Xsemble by Acism",
      "Sample engagements from Acism across generative AI, manufacturing, gaming, HR, consulting and IoT.",
    ),
  }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Our Sample Engagements"
        text="Explore how we have helped clients across industries with innovative solutions and measurable results."
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <article key={c.id} id={c.id} className="card-premium card-lift scroll-mt-28 p-8">
              <span
                className={`rounded-full px-3 py-1 text-sm font-semibold ${["bg-teal-soft text-teal", "bg-blue-soft text-blue", "bg-primary-soft text-primary"][i % 3] ?? ""}`}
              >
                {c.tag}
              </span>
              <h2 className="mt-4 text-2xl font-semibold text-foreground">{c.title}</h2>
              <p className="mt-3 text-lg text-foreground">{c.text}</p>
              <p className="mt-3 text-base text-muted-foreground">{c.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="pb-16 lg:pb-20">
        <div className="container-site">
          <CtaPanel
            title="Have a similar challenge?"
            text="Talk to our experts and get clear direction on which services best fit your needs."
          />
        </div>
      </section>
    </>
  );
}
