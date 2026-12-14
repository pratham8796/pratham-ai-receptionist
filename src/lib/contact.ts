import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid work email.").max(255),
  company: z.string().trim().min(1, "Please enter your company.").max(200),
  phone: z.string().trim().min(7, "Please enter your phone number.").max(30).regex(/^\+?[\d\s().-]+$/, "Please enter a valid phone number."),
  message: z.string().trim().max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function contactPayload(input: ContactInput) {
  const data = contactSchema.parse(input);
  return {
    name: data.name,
    phone: data.phone,
    requirement: `Email: ${data.email}\nCompany: ${data.company}\nMessage: ${data.message}`,
  };
}