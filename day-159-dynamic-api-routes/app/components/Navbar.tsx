import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        MyJourney
      </Link>

      <div className={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/tasks">Tasks</Link>
        <Link href="/dashboard/settings">Settings</Link>
        <Link href="/posts">Posts</Link>
      </div>
    </nav>
  );
}