import Link from "next/link";
import CreatePostForm from "./CreatePostForm";
import styles from "./page.module.css";

export default function NewPostPage() {
  return (
    <main className={styles.container}>
      <Link href="/posts" className={styles.backLink}>
        ← Back to Posts
      </Link>

      <header className={styles.header}>
        <span>CREATE SOMETHING NEW</span>
        <h1>Write a New Post</h1>
        <p>
          Share your thoughts by creating a new post.
        </p>
      </header>

      <CreatePostForm />
    </main>
  );
}