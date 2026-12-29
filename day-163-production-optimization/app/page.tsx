import Link from "next/link";
import styles from "./page.module.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Posts",
  description: "Explore the latest developer articles and posts.",
};

export default function Home() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>MY DEVELOPMENT JOURNEY</p>

        <h1>Building my future, one project at a time.</h1>

        <p className={styles.description}>
          Exploring modern web development with Next.js,
          TypeScript, and React.
        </p>

        <div className={styles.actions}>
          <Link href="/tasks" className={styles.primaryButton}>
            View Tasks
          </Link>

          <Link href="/about" className={styles.secondaryButton}>
            About Me
          </Link>
        </div>
      </section>
    </main>
  );
}