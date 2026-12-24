import { createFileRoute } from "@tanstack/react-router";

import { CtaPanel, PageHero } from "@/components/site/Sections";
import { seo } from "@/lib/seo";
import { blogPosts } from "@/lib/site-data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: seo(
      "Blog | Xsemble by Acism",
      "Thoughts from Acism on software careers, legacy applications and project estimation.",
    ),
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Insights on building software that lasts"
        text="Notes from our team on engineering, modernization and delivery."
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid max-w-4xl gap-6">
          {blogPosts.map((p) => (
            <article key={p.id} id={p.id} className="card-premium scroll-mt-28 p-8 sm:p-10">
              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{p.title}</h2>
              <p className="mt-3 text-lg font-medium text-foreground">{p.summary}</p>
              {p.body.map((para) => (
                <p key={para.slice(0, 24)} className="mt-4 text-base text-muted-foreground">
                  {para}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
      <section className="pb-16 lg:pb-20">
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
