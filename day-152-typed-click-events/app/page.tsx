
"use client";

import { useState } from "react";
import TaskCard from "../components/TaskCard";
import type { Task } from "../types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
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
      title: "Practice React events",
      description: "Learn component communication",
      status: "pending",
    },
  ]);

  const [title, setTitle] = useState("");

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setTitle(event.target.value);
  }

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (title.trim() === "") {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      status: "pending",
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask,
    ]);

    setTitle("");
  }

  function handleComplete(taskId: number) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: "completed" }
          : task
      )
    );
  }

  return (
    <main>
      <h1>My Learning Tasks</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a task"
          value={title}
          onChange={handleChange}
        />

        <button type="submit">Add Task</button>
      </form>

      <section>
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={handleComplete}
          />
        ))}
      </section>
    </main>
  );
}
