import TaskCard from "../components/TaskCard";
import type { Task } from "../types/task";

const tasks: Task[] = [
  {
    id: 1,
    title: "Learn TypeScript",
    description: "Understand types and interfaces",
    status: "completed",
  },
  {
    id: 2,
    title: "Learn Next.js",
    description: "Understand the App Router",
    status: "in-progress",
  },
  {
    id: 3,
    title: "Build a project",
    status: "pending",
  },
];

export default function Home() {
  return (
    <main>
      <h1>My Learning Tasks</h1>

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </main>
  );
}