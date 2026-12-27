export interface Task {
  id: number;
  title: string;
  description: string;
  status: "Completed" | "In Progress" | "Pending";
}

export const tasks: Task[] = [
  {
    id: 1,
    title: "Learn TypeScript",
    description: "Understand types, interfaces, and type safety.",
    status: "Completed",
  },
  {
    id: 2,
    title: "Learn Next.js",
    description: "Understand the App Router and server components.",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Build a fullstack application",
    description: "Combine frontend and backend technologies.",
    status: "Pending",
  },
];