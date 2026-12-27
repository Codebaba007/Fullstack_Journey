"use server";

import { postSchema } from "@/lib/post-schema";
import { env } from "@/lib/env";

export interface CreatePostState {
  success: boolean;
  message: string;
  postId: number | null;
  errors?: {
    title?: string;
    body?: string;
  };
}

export async function createPost(
  _previousState: CreatePostState,
  formData: FormData
): Promise<CreatePostState> {
  const result = postSchema.safeParse({
    title: formData.get("title"),
    body: formData.get("body"),
  });

  if (!result.success) {
    const errors: CreatePostState["errors"] = {};

    for (const issue of result.error.issues) {
      const field = issue.path[0];

      if (field === "title" && !errors.title) {
        errors.title = issue.message;
      }

      if (field === "body" && !errors.body) {
        errors.body = issue.message;
      }
    }

    return {
      success: false,
      message: "Please correct the highlighted fields.",
      postId: null,
      errors,
    };
  }

  try {
    const response = await fetch(
      `${env.POSTS_API_URL}/posts`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...result.data,
          userId: 1,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to create post.");
    }

    const post: { id: number } = await response.json();

    return {
      success: true,
      message: "Your post was submitted successfully!",
      postId: post.id,
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
      postId: null,
    };
  }
}