import styles from "./loading.module.css";

export default function PostDetailsLoading() {
  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.back} />
        <div className={styles.meta} />
        <div className={styles.title} />
        <div className={styles.titleShort} />
        <div className={styles.line} />
        <div className={styles.line} />
        <div className={styles.lineShort} />
      </div>
    </main>
  );
}