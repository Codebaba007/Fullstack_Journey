"use server";

export interface CreatePostState {
  success: boolean;
  message: string;
  postId: number | null;
}

export async function createPost(
  previousState: CreatePostState,
  formData: FormData
): Promise<CreatePostState> {
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();

  if (title.length < 3) {
    return {
      success: false,
      message: "Title must contain at least 3 characters.",
      postId: null,
    };
  }

  if (body.length < 10) {
    return {
      success: false,
      message: "Post content must contain at least 10 characters.",
      postId: null,
    };
  }

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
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