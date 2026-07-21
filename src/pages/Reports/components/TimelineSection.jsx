import styles from "../Reports.module.css";

export default function TimelineSection({ events }) {
  return (
    <section className={styles.reportSection} aria-labelledby="report-timeline-title">
      <h2 id="report-timeline-title">Timeline</h2>
      {events.length ? (
        <ol className={styles.timeline}>
          {events.map((event, index) => (
            <li key={`${event.time}-${event.event}-${index}`}>
              <span className={styles.timelineMarker} aria-hidden="true" />
              <div>
                <time>{event.time}</time>
                <strong>{event.event}</strong>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className={styles.emptySection}>No timeline events recorded.</p>
      )}
    </section>
  );
}
