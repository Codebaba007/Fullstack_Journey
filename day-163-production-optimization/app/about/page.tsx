import Link from "next/link";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.container}>
      <p className={styles.eyebrow}>ABOUT THIS PROJECT</p>

      <h1>Learning Next.js</h1>

      <p className={styles.description}>
        This project is part of my fullstack development journey.
        Im learning to build structured, maintainable applications
        using Next.js and TypeScript.
      </p>

      <Link href="/" className={styles.link}>
        Back to Home
      </Link>
    </main>
  );
}