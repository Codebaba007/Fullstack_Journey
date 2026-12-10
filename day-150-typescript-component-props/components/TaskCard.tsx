import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <article>
      <h2>{task.title}</h2>

      {task.description && <p>{task.description}</p>}

      <p>Status: {task.status}</p>
    </article>
  );
}