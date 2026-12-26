export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export async function getPosts(): Promise<Post[]> {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const posts: Post[] = await response.json();

    return posts;
  } catch (error) {
    console.error("Failed to fetch posts:", error);

    throw new Error("Unable to retrieve posts.");
  }
}
export async function getPost(id: string): Promise<Post | null> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }

    throw new Error(`Failed to fetch post: ${response.status}`);
  }

  const post: Post = await response.json();

  if (!post.id) {
    return null;
  }

  return post;
}