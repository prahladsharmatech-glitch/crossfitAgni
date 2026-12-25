import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[+\d\s()-]+$/, "Phone number contains invalid characters"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(120, "Email is too long"),
  enquiryType: z.enum([
    "trial",
    "membership",
    "personal_training",
    "program",
    "general",
  ]),
  preferredBatch: z.string().trim().max(40).optional().default(""),
  programSlug: z.string().trim().max(80).optional().default(""),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters")
    .optional()
    .default(""),
  // Honeypot anti-spam field (must remain empty)
  website: z.string().max(0, "Spam detected").optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const statusUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "scheduled", "joined", "archived"]),
  notes: z.string().trim().max(500).optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(6, "Password is required").max(128),
});

export const programCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(100),
  subtitle: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(800),
  benefits: z.array(z.string().trim().min(2).max(160)).min(1).max(6),
  imageUrl: z.string().trim().min(1).max(300),
  verified: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(100).default(10),
});

export const settingsUpdateSchema = z.object({
  heroHeadline: z.string().trim().min(4).max(140).optional(),
  heroSubheadline: z.string().trim().min(4).max(300).optional(),
  primaryPhone: z.string().trim().min(8).max(24).optional(),
  secondaryPhone: z.string().trim().min(8).max(24).optional(),
  contactEmail: z.string().trim().email().max(120).optional(),
  instagramUrl: z.string().trim().max(250).optional(),
  facebookUrl: z.string().trim().max(250).optional(),
});

export function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}
