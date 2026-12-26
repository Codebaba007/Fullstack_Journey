"use client";

import { useEffect } from "react";
import styles from "./error.module.css";

interface PostsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PostsError({
  error,
  reset,
}: PostsErrorProps) {
  useEffect(() => {
    console.error("Posts page error:", error);
  }, [error]);

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.icon}>!</div>

        <span className={styles.eyebrow}>SOMETHING WENT WRONG</span>

        <h1>Unable to load posts</h1>

        <p>
          We couldn't retrieve the posts right now.
          Please check your connection and try again.
        </p>

        {error.digest && (
          <p className={styles.errorCode}>
            Reference: {error.digest}
          </p>
        )}

        <button
          type="button"
          className={styles.retryButton}
          onClick={() => reset()}
        >
          Try Again
        </button>
      </section>
    </main>
  );
}