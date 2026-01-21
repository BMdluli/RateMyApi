import { z } from "zod";

export const apiSchema = z.object({
  name: z.string().min(3).max(100),
  description: z.string().max(500),
  websiteUrl: z.string().url(),
});

export const fetchApisSchema = z.object({
  searchTerm: z.string().optional(),
  page: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
  limit: z
    .string()
    .transform((val) => parseInt(val, 10))
    .optional(),
});

export const fetchApiSchema = z.object({
  apiId: z.string().uuid(),
});
