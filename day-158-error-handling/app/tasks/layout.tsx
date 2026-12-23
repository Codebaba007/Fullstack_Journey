import styles from "./layout.module.css";

export default function TasksLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <p>MY WORKSPACE</p>
        <h1>Task Management</h1>
      </header>

      {children}
    </section>
  );
}