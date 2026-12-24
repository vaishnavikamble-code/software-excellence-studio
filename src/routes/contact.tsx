import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/Sections";
import { seo } from "@/lib/seo";
import { company } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo(
      "Contact Us | Xsemble by Acism",
      "Talk to Acism about application development, modernization, consulting or AI solutions.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your software"
        text="Talk to our experts and get clear direction on which services best fit your needs."
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="card-premium p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-foreground">Send us a message</h2>
            <p className="mb-8 mt-2 text-muted-foreground">
              Fields marked with <span className="text-primary">*</span> are required.
            </p>
            <ContactForm />
          </div>
          <aside className="grid content-start gap-6">
            <div className="card-premium p-7">
              <h2 className="text-xl font-semibold text-foreground">Contact details</h2>
              <ul className="mt-5 space-y-5">
                <li className="flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-cyan-soft">
                    <Phone className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">Phone</span>
                    <a href={company.phoneHref} className="font-semibold text-primary hover:text-primary-hover">
                      {company.phone}
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">Email</span>
                    <a
                      href={`mailto:${company.email}`}
                      className="break-all font-semibold text-primary hover:text-primary-hover"
                    >
                      {company.email}
                    </a>
                  </span>
                </li>
              </ul>
            </div>
            <div className="card-premium p-7">
              <h2 className="text-xl font-semibold text-foreground">{company.legalName}</h2>
              <p className="mt-3 text-base text-muted-foreground">CIN: {company.cin}</p>
              <p className="text-base text-muted-foreground">MSME Reg. No.: {company.msme}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
