import "server-only";
import { env } from "./env";

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export async function getPosts(): Promise<Post[]> {
  const response = await fetch(`${env.POSTS_API_URL}/posts`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch posts.");
  }

  return response.json();
}

export async function getPost(id: string): Promise<Post | null> {
  const response = await fetch(
    `${env.POSTS_API_URL}/posts/${id}`,
    {
      cache: "no-store",
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch post: ${response.status}`);
  }

  const post: Post = await response.json();

  if (!post.id) {
    return null;
  }

  return post;
}