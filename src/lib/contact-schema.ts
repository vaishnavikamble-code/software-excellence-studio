import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email is too long"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .regex(/^[0-9+()\-\s.]*$/, "Use digits, spaces and + - ( ) only"),
  company: z.string().trim().max(150, "Company name is too long"),
  subject: z.string().trim().min(3, "Please add a subject").max(150, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters)")
    .max(2000, "Message must be under 2000 characters"),
  // Hidden field a person leaves empty.
  website: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
