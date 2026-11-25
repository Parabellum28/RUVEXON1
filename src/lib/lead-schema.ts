import { z } from "zod";
import { engineeringServices, platforms, products, solutions } from "@/data/catalog";

export const leadInterests = [
  ...solutions.map(({ name }) => name),
  ...platforms.map(({ name }) => name),
  "Engineering services",
  "Products",
  "General inquiry",
] as const;

export const leadItems = [
  ...products.map(({ name }) => name),
  ...platforms.map(({ name }) => name),
  ...engineeringServices.map(({ name }) => name),
] as const;
const allowedLeadItems = new Set<string>(leadItems);

function cleanText(value: string) {
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const leadIdentitySchema = z.object({
  name: z.string().trim().min(2).max(100).transform(cleanText).pipe(z.string().min(2).max(100)),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  phone: z.string().trim().min(7).max(24).regex(/^\+?[0-9][0-9\s().-]*$/).refine((value) => value.replace(/\D/g, "").length >= 7),
});

const leadFieldsSchema = z.object({
  ...leadIdentitySchema.shape,
  company: z.string().trim().max(120).transform(cleanText).pipe(z.string().max(120)).default(""),
  interest: z.enum(leadInterests),
  product: z.string().trim().max(120).transform(cleanText).pipe(z.string().max(120)).default(""),
  message: z.string().trim().min(5).max(2000).transform(cleanText).pipe(z.string().min(5).max(2000)),
  source: z.enum(["chatbot", "contact"]),
  consent: z.literal(true),
  website: z.string().max(100).optional().default(""),
});

export const leadFormSchema = leadFieldsSchema.superRefine((lead, context) => {
  if (lead.product && !allowedLeadItems.has(lead.product)) {
    context.addIssue({ code: "custom", path: ["product"], message: "Choose an available product or service." });
  }
});

export type LeadFormValues = z.input<typeof leadFormSchema>;
export type ValidatedLead = z.output<typeof leadFormSchema>;

export const leadPrefillSchema = leadFieldsSchema.pick({
  name: true,
  email: true,
  phone: true,
  company: true,
  interest: true,
  product: true,
  message: true,
});
