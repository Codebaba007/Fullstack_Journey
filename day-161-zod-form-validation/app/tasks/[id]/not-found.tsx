import Link from "next/link";

export default function TaskNotFound() {
  return (
    <main
      style={{
        maxWidth: "700px",
        margin: "100px auto",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <h1>Task Not Found</h1>

      <p>
        The task you are looking for does not exist.
      </p>

      <Link href="/tasks">Return to Tasks</Link>
    </main>
  );
}