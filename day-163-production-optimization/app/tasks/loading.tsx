import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} />

      <h2>Loading tasks...</h2>

      <p>Please wait while your workspace loads.</p>
    </div>
  );
}