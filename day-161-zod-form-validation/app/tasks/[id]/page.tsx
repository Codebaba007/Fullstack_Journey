import Link from "next/link";
import { notFound } from "next/navigation";
import { tasks } from "../../../lib/tasks";
import styles from "./page.module.css";

interface TaskDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function TaskDetailsPage({
  params,
}: TaskDetailsPageProps) {
  const { id } = await params;

  const task = tasks.find(
    (item) => item.id === Number(id)
  );

  if (!task) {
    notFound();
  }

  return (
    <main className={styles.container}>
      <p className={styles.eyebrow}>TASK DETAILS</p>

      <article className={styles.card}>
        <span className={styles.status}>{task.status}</span>

        <h1>{task.title}</h1>

        <p className={styles.description}>
          {task.description}
        </p>

        <p className={styles.taskId}>
          Task ID: {task.id}
        </p>

        <Link href="/tasks" className={styles.backLink}>
          Back to Tasks
        </Link>
      </article>
    </main>
  );
}