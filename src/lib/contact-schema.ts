import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "nameLength").max(100, "nameLength"),
  email: z.string().trim().email("emailInvalid").max(255, "emailInvalid"),
  company: z.string().trim().max(120, "companyLength"),
  message: z.string().trim().min(20, "messageLength").max(2000, "messageLength"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;