import { z } from "zod";

export const getArticlesSchema = z.object({
  q: z.string().trim().min(1).optional(),

  category: z.string().trim().min(1).optional(),

  tag: z.string().trim().min(1).optional(),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  cursor: z
    .string()
    .trim()
    .regex(/^[a-fA-F0-9]{24}$/, "Cursor must be a valid article ID")
    .optional(),
});
