import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Website Development",
  "Web Application Development",
  "Desktop Application Development",
  "Mobile App Development",
  "AI & Business Automation",
  "AI Video & Creative Production",
  "Multiple Services",
] as const;

export const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 to $15,000",
  "$15,000 to $35,000",
  "$35,000 to $75,000",
  "$75,000+",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediate within 2 to 4 weeks",
  "1 to 2 months",
  "2 to 4 months",
  "4+ months or flexible",
] as const;

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid business email").max(180),
  company: z.string().trim().max(140).optional().default(""),
  websiteUrl: z
    .string()
    .trim()
    .max(260)
    .optional()
    .default("")
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val) || /^[a-z0-9.-]+\.[a-z]{2,}/i.test(val),
      "Please enter a valid website URL such as https://example.com"
    ),
  service: z.string().trim().min(2, "Please select a service").max(120),
  budget: z.string().trim().min(2, "Please select an estimated budget").max(80),
  timeline: z.string().trim().min(2, "Please select a desired timeline").max(80),
  description: z
    .string()
    .trim()
    .min(15, "Please provide a brief description of your project with 15+ characters")
    .max(4000),
  sourcePage: z.enum(["contact", "quote"]).optional().default("contact"),
  // Spam-protection honeypot & timing fields
  company_website_hp: z.string().max(0, "Invalid submission").optional().default(""),
  formLoadedAt: z.number().optional(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Password is required."),
});

