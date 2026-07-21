import styles from "../FactoryMap.module.css";

export default function ActivityTimeline({ activity }) {
  if (!activity.length) {
    return <p className={styles.emptyState}>No recent activity.</p>;
  }

  return (
    <ol className={styles.timeline} aria-label="Recent activity">
      {activity.map((item, index) => (
        <li key={`${item.time ?? "event"}-${item.event ?? item}-${index}`}>
          <time>{item.time ?? "Now"}</time>
          <span>{item.event ?? item}</span>
        </li>
      ))}
    </ol>
  );
}
