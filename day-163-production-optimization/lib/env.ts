import "server-only";
import { z } from "zod";

const envSchema = z.object({
  POSTS_API_URL: z.string().url(),
});

export const env = envSchema.parse({
  POSTS_API_URL: process.env.POSTS_API_URL,
});