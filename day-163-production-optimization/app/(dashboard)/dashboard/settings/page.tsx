import Link from "next/link";
import styles from "./page.module.css";

export default function SettingsPage() {
  return (
    <main className={styles.container}>
      <p className={styles.eyebrow}>DASHBOARD</p>

      <h1>Settings</h1>

      <p className={styles.description}>
        Manage your application preferences and account settings.
      </p>

      <Link href="/" className={styles.link}>
        Return Home
      </Link>
    </main>
  );
}