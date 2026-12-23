
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: number) => void;
}

export default function TaskCard({
  task,
  onComplete,
}: TaskCardProps) {
  function handleCompleteClick(
    _event: React.MouseEvent<HTMLButtonElement>
  ) {
    onComplete(task.id);
  }

  return (
    <article>
      <h2>{task.title}</h2>

      {task.description && <p>{task.description}</p>}

      <p>Status: {task.status}</p>

      {task.status !== "completed" && (
        <button
          type="button"
          onClick={handleCompleteClick}
        >
          Mark as completed
        </button>
      )}
    </article>
  );
}
