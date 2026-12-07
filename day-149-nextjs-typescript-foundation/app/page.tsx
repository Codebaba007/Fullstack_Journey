type Task = {
  id: number;
  title: string;
  completed: boolean;
};

const tasks: Task[] = [
  {
    id: 1,
    title: "Learn Next.js",
    completed: true,
  },
  {
    id: 2,
    title: "Learn TypeScript",
    completed: false,
  },
  {
    id: 3,
    title: "Build a project",
    completed: false,
  },
];

export default function Home() {
  return (
    <main>
      <h1>My Learning Tasks</h1>

      {tasks.map((task) => (
        <div key={task.id}>
          <h2>{task.title}</h2>
          <p>{task.completed ? "Completed" : "Pending"}</p>
        </div>
      ))}
    </main>
  );
}