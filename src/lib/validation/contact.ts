import { z } from "zod";
import { SERVICES } from "@/lib/data/services";

export const SERVICE_OPTIONS = SERVICES.map((service) => service.slug);

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100, "Keep it under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  phone: z.string().trim().max(30, "Keep it under 30 characters.").optional().or(z.literal("")),
  service: z
    .string()
    .min(1, "Select a service.")
    .refine((value) => SERVICE_OPTIONS.includes(value), "Select a valid service."),
  details: z
    .string()
    .trim()
    .min(20, "Add a bit more detail (at least 20 characters).")
    .max(2000, "Keep it under 2000 characters."),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
