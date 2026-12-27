import { z } from "zod";

export const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters.")
    .max(100, "Title cannot exceed 100 characters."),

  body: z
    .string()
    .trim()
    .min(10, "Content must contain at least 10 characters.")
    .max(2000, "Content cannot exceed 2000 characters."),
});

export type PostFormData = z.infer<typeof postSchema>;