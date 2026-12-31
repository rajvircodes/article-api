import { Cursor } from "mongoose";
import { z } from "zod";
export const getArticleSchema = z.object({
  q: z.string().trim().min(1).optional(),

  category: z.string().trim().min(1).optional(),

  tag: z.string().trim().min(1).optional(),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  cursor: z.string().trim().min(1).optional(),
});
