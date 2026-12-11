import { z } from "zod";

export const projectStatusSchema = z.enum([
  "completed",
  "prototype",
  "in-progress",
  "research",
  "planned",
]);

export const projectCategorySchema = z.enum([
  "ai-agents",
  "cybersecurity",
  "industrial-ai",
  "engineering",
]);

export const researchStatusSchema = z.enum([
  "published",
  "in-preparation",
  "draft",
  "experiment",
]);

export const contributorSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  contribution: z.string().min(1),
  profileSlug: z.string().optional(),
});

export const mediaImageSchema = z.object({
  base: z.string().min(1),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  widths: z.array(z.number().int().positive()).min(1),
  caption: z.string().optional(),
});

export const projectSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: projectCategorySchema,
  status: projectStatusSchema,
  featured: z.boolean(),
  date: z.string().regex(/^\d{4}-\d{2}$/),
  contributors: z.array(contributorSchema).min(1),
  technologies: z.array(z.string()).min(1),
  problem: z.string().min(1),
  approach: z.string().min(1),
  built: z.array(z.string()).min(1),
  notBuilt: z.array(z.string()).optional(),
  results: z.string().optional(),
  limitations: z.array(z.string()).min(1),
  security: z.array(z.string()).optional(),
  demoUrl: z.url().optional(),
  repositoryUrl: z.url().optional(),
  image: mediaImageSchema.optional(),
});

export const researchSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  status: researchStatusSchema,
  date: z.string().regex(/^\d{4}-\d{2}$/),
  authors: z.array(z.string()).min(1),
  topics: z.array(z.string()).min(1),
  abstract: z.string().min(1),
  body: z.array(z.string()).min(1),
  limitations: z.array(z.string()).optional(),
  link: z.url().optional(),
});

export const personSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  focus: z.array(z.string()).min(1),
  bio: z.string().min(1),
  contributions: z.array(z.string()).min(1),
  links: z
    .array(
      z.object({
        label: z.string().min(1),
        href: z.url(),
      }),
    )
    .optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.email("Please enter a valid email address."),
  organization: z.string().trim().max(200).optional().or(z.literal("")),
  enquiryType: z.enum([
    "recruitment",
    "industrial",
    "research",
    "collaboration",
    "other",
  ]),
  message: z
    .string()
    .trim()
    .min(20, "Please add a little more detail (at least 20 characters).")
    .max(4000, "Please keep the message under 4000 characters."),
  consent: z.boolean().refine((value) => value === true, {
    message: "Please acknowledge the privacy notice.",
  }),
});

export type ProjectStatus = z.infer<typeof projectStatusSchema>;
export type ProjectCategory = z.infer<typeof projectCategorySchema>;
export type ResearchStatus = z.infer<typeof researchStatusSchema>;
export type Contributor = z.infer<typeof contributorSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Research = z.infer<typeof researchSchema>;
export type Person = z.infer<typeof personSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
