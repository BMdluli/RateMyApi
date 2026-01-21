import { z } from "zod";

export const createReviewSchema = z.object({
  apiId: z.string().optional(),
  userId: z.string().optional(),
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
});
