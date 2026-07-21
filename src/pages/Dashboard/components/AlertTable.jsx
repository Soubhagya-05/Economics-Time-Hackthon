import Card from "../../../components/common/Card/Card.jsx";
import StatusBadge from "../../../components/common/StatusBadge/StatusBadge.jsx";
import styles from "./AlertTable.module.css";

const severityTone = {
  Critical: "danger",
  High: "danger",
  Medium: "warning",
  Low: "success",
  Warning: "warning",
};

export default function AlertTable({ alerts }) {
  if (!alerts.length) {
    return (
      <Card>
        <p className={styles.emptyState}>No active alerts.</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption>Recent factory safety alerts</caption>
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">Zone</th>
              <th scope="col">Incident</th>
              <th scope="col">Severity</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert, index) => (
              <tr key={alert.id ?? `${alert.time}-${alert.zone}-${alert.incident}-${index}`}>
                <td>{alert.time}</td>
                <td>{alert.zone}</td>
                <td>{alert.incident}</td>
                <td>
                  <StatusBadge tone={severityTone[alert.severity]}>{alert.severity}</StatusBadge>
                </td>
                <td>{alert.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
