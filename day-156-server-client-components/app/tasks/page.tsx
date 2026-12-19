import Link from "next/link";
import { tasks } from "../../lib/tasks";
import styles from "./page.module.css";

export default function TasksPage() {
  return (
    <main className={styles.container}>
      <p className={styles.eyebrow}>YOUR WORKSPACE</p>

      <h1>Learning Tasks</h1>

      <section className={styles.taskList}>
        {tasks.map((task) => (
          <article key={task.id} className={styles.taskCard}>
            <div>
              <h2>{task.title}</h2>
              <p>{task.status}</p>
            </div>

            <Link
              href={`/tasks/${task.id}`}
              className={styles.detailsLink}
            >
              View Details
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}