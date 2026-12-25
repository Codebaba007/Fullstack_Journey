import Link from "next/link";
import styles from "./not-found.module.css";

export default function PostNotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <span className={styles.code}>404</span>

        <h1>Post not found</h1>

        <p>
          This post doesnt exist or may no longer be available.
          Lets get you back to the collection.
        </p>

        <Link href="/posts" className={styles.button}>
          Browse all posts
        </Link>
      </section>
    </main>
  );
}