import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

const empty: ContactInput = {
  name: "",
  email: "",
  phone: "",
  company: "",
  subject: "",
  message: "",
  website: "",
};

type Errors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: (input: ContactInput) => send({ data: input }),
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(empty);
      } else {
        toast.error("We couldn't send your message. Please try again.");
      }
    },
    onError: () => toast.error("We couldn't send your message. Please try again."),
  });

  const set = (key: keyof ContactInput) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((er) => {
      const next = { ...er };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactInput | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 py-6" role="status">
        <span className="inline-flex size-14 items-center justify-center rounded-xl bg-cyan-soft text-foreground">
          <CheckCircle2 className="size-7" />
        </span>
        <h2 className="text-2xl font-bold text-primary">Thank you, your message has been sent.</h2>
        <p className="text-muted-foreground">We have received your enquiry.</p>
        <Button variant="outline" size="xl" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  const field = (
    key: Exclude<keyof ContactInput, "website" | "message">,
    label: string,
    opts: { type?: string; required?: boolean; autoComplete?: string; maxLength: number },
  ) => (
    <div>
      <Label htmlFor={key} className="mb-2 block text-base font-semibold text-foreground">
        {label}
        {opts.required ? <span className="text-primary"> *</span> : null}
      </Label>
      <Input
        id={key}
        name={key}
        type={opts.type ?? "text"}
        value={values[key]}
        onChange={set(key)}
        maxLength={opts.maxLength}
        autoComplete={opts.autoComplete}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        className="h-12 rounded-lg bg-card text-base md:text-base"
      />
      {errors[key] && (
        <p id={`${key}-error`} className="mt-1.5 text-sm font-medium text-destructive">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Full name", { required: true, autoComplete: "name", maxLength: 100 })}
        {field("email", "Email", { type: "email", required: true, autoComplete: "email", maxLength: 255 })}
        {field("phone", "Phone", { type: "tel", autoComplete: "tel", maxLength: 30 })}
        {field("company", "Company", { autoComplete: "organization", maxLength: 150 })}
      </div>
      {field("subject", "Subject", { required: true, maxLength: 150 })}
      <div>
        <Label htmlFor="message" className="mb-2 block text-base font-semibold text-foreground">
          Message<span className="text-primary"> *</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={set("message")}
          maxLength={2000}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="rounded-lg bg-card text-base md:text-base"
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm font-medium text-destructive">
            {errors.message}
          </p>
        )}
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={set("website")}
        />
      </div>
      <div>
        <Button type="submit" size="xl" disabled={mutation.isPending}>
          {mutation.isPending ? "Sending…" : "Send Message"} <Send />
        </Button>
      </div>
    </form>
  );
}
