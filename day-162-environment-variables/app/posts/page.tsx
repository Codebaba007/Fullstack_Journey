import Link from "next/link";
import { getPosts } from "@/lib/posts";
import styles from "./page.module.css";

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>OUR BLOG</span>
          <h1>Latest Posts</h1>
          <p>Explore articles and ideas from our community.</p>
        </div>

        <Link href="/posts/new" className={styles.createButton}>
          + Create New Post
        </Link>
      </header>

      <div className={styles.grid}>
        {posts.slice(0, 12).map((post) => (
          <Link
            href={`/posts/${post.id}`}
            key={post.id}
            className={styles.cardLink}
          >
            <article className={styles.card}>
              <span className={styles.postNumber}>
                POST #{post.id}
              </span>

              <h2>{post.title}</h2>

              <p>{post.body}</p>

              <span className={styles.readMore}>
                Read Article →
              </span>
            </article>
          </Link>
        ))}
      </div>
    </main>
  );
}