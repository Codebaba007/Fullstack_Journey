import { getPosts } from "@/lib/posts";
import styles from "./page.module.css";
import Link from "next/link";

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>EXPLORE CONTENT</span>

        <h1>Community Posts</h1>

        <p>
          Discover posts from our community. This page retrieves
          real data from an external API.
        </p>

        <div className={styles.stats}>
          <strong>{posts.length}</strong>
          <span>Posts available</span>
        </div>
      </header>

      <section className={styles.grid}>
        {posts.slice(0, 12).map((post) => (
  <Link
    key={post.id}
    href={`/posts/${post.id}`}
    className={styles.cardLink}
  >
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.postNumber}>
          POST #{post.id}
        </span>

        <span className={styles.user}>
          USER {post.userId}
        </span>
      </div>

      <h2>{post.title}</h2>

      <p>{post.body}</p>

      <span className={styles.readMore}>
        Read full post →
      </span>
    </article>
  </Link>
))}
      </section>
    </main>
  );
}