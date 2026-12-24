import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  company: "Example Ltd",
  subject: "New project",
  message: "We would like to discuss a modernization project.",
  website: "",
};

describe("contact form validation", () => {
  it("accepts a complete enquiry and trims it", () => {
    const r = contactSchema.parse({ ...valid, name: "  Asha Rao  " });
    expect(r.name).toBe("Asha Rao");
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects an empty or too long message", () => {
    expect(contactSchema.safeParse({ ...valid, message: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
  it("rejects markup-like characters in the phone number", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "<script>" }).success).toBe(false);
  });
});
