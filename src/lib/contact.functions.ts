import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, phone, company, subject, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name,
      email,
      phone: phone || null,
      company: company || null,
      subject,
      message,
    });
    if (error) {
      console.error("contact submission insert failed", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot: stored, not emailed
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New website enquiry",
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nCompany: ${company || "-"}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
