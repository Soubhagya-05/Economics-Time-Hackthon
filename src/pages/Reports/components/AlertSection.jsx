import StatusBadge from "../../../components/common/StatusBadge/StatusBadge.jsx";
import styles from "../Reports.module.css";

const severityTone = {
  Critical: "danger",
  High: "danger",
  Low: "success",
  Medium: "warning",
  Warning: "warning",
};

export default function AlertSection({ alerts }) {
  return (
    <section className={styles.reportSection} aria-labelledby="report-alerts-title">
      <h2 id="report-alerts-title">Alerts</h2>
      {alerts.length ? (
        <div className={styles.alertList}>
          {alerts.map((alert, index) => (
            <article className={styles.alertCard} key={alert.id ?? `${alert.time}-${index}`}>
              <div>
                <time>{alert.time}</time>
                <strong>{alert.incident}</strong>
                <p>{alert.status}</p>
              </div>
              <StatusBadge tone={severityTone[alert.severity]}>{alert.severity}</StatusBadge>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.emptySection}>No alerts recorded.</p>
      )}
    </section>
  );
}
