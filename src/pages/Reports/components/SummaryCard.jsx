import styles from "../Reports.module.css";

export default function SummaryCard({ label, value }) {
  return (
    <article className={styles.summaryCard}>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
