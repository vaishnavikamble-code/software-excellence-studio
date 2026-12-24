import { createFileRoute } from "@tanstack/react-router";
import { DraftingCompass } from "lucide-react";

import { CtaPanel, IconTile, PageHero } from "@/components/site/Sections";
import { seo } from "@/lib/seo";
import { advantages } from "@/lib/site-data";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: seo(
      "Our Approach | Xsemble by Acism",
      "Blueprint-led development, a guarantee of success, a 5-year warranty and full transparency.",
    ),
  }),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Approach"
        title="A blueprint first, then software you can trust"
        text="Our approach is built on technology, process maturity and a long-term focus."
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-6">
          <article
            id="blueprint"
            className="card-premium grid scroll-mt-28 gap-6 p-8 sm:grid-cols-[auto_1fr] sm:p-10"
          >
            <IconTile icon={DraftingCompass} />
            <div>
              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                Blueprint-led Development
              </h2>
              <p className="mt-3 text-lg text-foreground">
                Every application starts as a visual blueprint and is built to match it.
              </p>
              <p className="mt-3 text-base text-muted-foreground">
                The blueprint shows the parts of the software and how they connect. Development
                follows it, so scope is clear from the start and the model remains a true picture of
                the software throughout its life.
              </p>
            </div>
          </article>
          {advantages
            .filter((a) => a.id !== "unique")
            .map((a, i) => (
              <article
                key={a.id}
                id={a.id}
                className="card-premium grid scroll-mt-28 gap-6 p-8 sm:grid-cols-[auto_1fr] sm:p-10"
              >
                <IconTile icon={a.icon} tone={i % 2 === 0 ? "cyan" : "primary"} />
                <div>
                  <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{a.title}</h2>
                  <p className="mt-3 text-lg text-foreground">{a.text}</p>
                  <p className="mt-3 text-base text-muted-foreground">{a.detail}</p>
                </div>
              </article>
            ))}
        </div>
      </section>
      <section className="pb-16 lg:pb-20">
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
