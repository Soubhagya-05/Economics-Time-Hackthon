import styles from "../Simulation.module.css";

export default function Timeline({ events }) {
  return (
    <ol className={styles.timelineList}>
      {events.map((event, index) => (
        <li className={styles.timelineItem} key={event}>
          <span className={styles.timelineMarker} aria-hidden="true">
            <span className={styles.timelineDot} />
            {index < events.length - 1 ? <span className={styles.timelineLine} /> : null}
          </span>
          <span className={styles.timelineContent}>
            <strong>{event}</strong>
          </span>
        </li>
      ))}
    </ol>
  );
}
