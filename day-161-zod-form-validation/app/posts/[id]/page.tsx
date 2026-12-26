import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/posts";
import styles from "./page.module.css";

interface PostDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailsPage({
  params,
}: PostDetailsPageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <Link href="/posts" className={styles.backLink}>
          ← Back to all posts
        </Link>

        <div className={styles.meta}>
          <span>POST #{post.id}</span>
          <span>USER {post.userId}</span>
        </div>

        <h1>{post.title}</h1>

        <div className={styles.divider} />

        <p className={styles.body}>{post.body}</p>

        <footer className={styles.footer}>
          <span>Published by User {post.userId}</span>
          <Link href="/posts">Explore more posts</Link>
        </footer>
      </article>
    </main>
  );
}