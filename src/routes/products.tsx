import { createFileRoute } from "@tanstack/react-router";
import { Blocks, GitBranch, Layers } from "lucide-react";

import { CtaPanel, IconTile, PageHero, SectionHeading } from "@/components/site/Sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: seo(
      "Products | Xsemble by Acism",
      "Xsemble is Acism's blueprint-led platform for building software from a visual model.",
    ),
  }),
  component: ProductsPage,
});

const steps = [
  {
    icon: GitBranch,
    title: "1. Draw the blueprint",
    text: "The application is first captured as a visual model that shows its parts and how they connect.",
  },
  {
    icon: Blocks,
    title: "2. Build the components",
    text: "Each part of the blueprint is developed as a small, independent component that is easy to test.",
  },
  {
    icon: Layers,
    title: "3. Assemble the software",
    text: "Components are assembled according to the blueprint, so the model and the software stay in step.",
  },
];

function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Xsemble: software assembled from a blueprint"
        text="Xsemble is the technology behind our blueprint-led software development."
      />
      <section id="xsemble" className="scroll-mt-24 py-16 lg:py-20">
        <div className="container-site">
          <div className="card-premium p-8 sm:p-12">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Xsemble Platform</h2>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              With Xsemble, an application is described by a visual model and built from components
              that fit into it. Because the software is assembled from that model, the model is
              always up to date. It is what gives our clients transparency into how their software
              works, and what keeps the software easy to enhance and maintain.
            </p>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-24 border-y border-border bg-warm-soft py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="How it works" title="From blueprint to working software" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <article key={s.title} className="card-premium card-lift p-8">
                <IconTile icon={s.icon} tone={(["primary", "blue", "teal"] as const)[i] ?? "primary"} />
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
            title="Want to see Xsemble in action?"
            text="Get in touch and we will walk you through how a blueprint becomes working software."
          />
        </div>
      </section>
    </>
  );
}
