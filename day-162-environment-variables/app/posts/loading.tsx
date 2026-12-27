import styles from "./loading.module.css";

export default function PostsLoading() {
  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headingSkeleton} />
        <div className={styles.descriptionSkeleton} />
      </div>

      <div className={styles.grid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.line} />
            <div className={styles.title} />
            <div className={styles.description} />
            <div className={styles.descriptionShort} />
          </div>
        ))}
      </div>
    </main>
  );
}