"use client";

import { useState } from "react";
import type { Task } from "@/lib/tasks";
import styles from "./TaskFilter.module.css";

type FilterStatus = Task["status"] | "All";

interface TaskFilterProps {
  tasks: Task[];
}

const filters: FilterStatus[] = [
  "All",
  "Pending",
  "In Progress",
  "Completed",
];

export default function TaskFilter({ tasks }: TaskFilterProps) {
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("All");

  const filteredTasks = tasks.filter((task) => {
    return activeFilter === "All" || task.status === activeFilter;
  });

  return (
    <section className={styles.container}>
      <div className={styles.filters} aria-label="Filter tasks">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`${styles.filterButton} ${
              activeFilter === filter ? styles.active : ""
            }`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <p className={styles.resultCount}>
        Showing {filteredTasks.length} of {tasks.length} tasks
      </p>

      {filteredTasks.length > 0 ? (
        <div className={styles.taskList}>
          {filteredTasks.map((task) => (
            <article key={task.id} className={styles.taskCard}>
              <div>
                <h2>{task.title}</h2>
                <p>{task.description}</p>
              </div>

              <span
                className={`${styles.status} ${
                  styles[task.status.replace(" ", "") as keyof typeof styles]
                }`}
              >
                {task.status}
              </span>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.emptyMessage}>
          No tasks found for this status.
        </p>
      )}
    </section>
  );
}