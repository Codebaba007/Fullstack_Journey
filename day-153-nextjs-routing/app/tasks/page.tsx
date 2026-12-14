import Link from "next/link";
import styles from "./page.module.css";

const tasks = [
  {
    id: 1,
    title: "Learn TypeScript",
    status: "Completed",
  },
  {
    id: 2,
    title: "Learn Next.js",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Build a fullstack application",
    status: "Pending",
  },
];

export default function TasksPage() {
  return (
    <main className={styles.container}>
      <p className={styles.eyebrow}>YOUR WORKSPACE</p>

      <h1>Learning Tasks</h1>

      <section className={styles.taskList}>
        {tasks.map((task) => (
          <article key={task.id} className={styles.taskCard}>
            <h2>{task.title}</h2>
            <span>{task.status}</span>
          </article>
        ))}
      </section>

      <Link href="/" className={styles.backLink}>
        Back to Home
      </Link>
    </main>
  );
}