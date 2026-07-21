import styles from "../FactoryMap.module.css";

export default function SensorCard({ label, value }) {
  return (
    <article className={styles.sensorCard}>
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
