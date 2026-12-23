import styles from "./layout.module.css";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <h2>Workspace</h2>

        <p>Dashboard</p>
        <p>Settings</p>
      </aside>

      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}