import StatusBadge from "../../../components/common/StatusBadge/StatusBadge.jsx";
import styles from "../Reports.module.css";

export default function ReportHeader({ incidentId, generatedAt, status }) {
  return (
    <section className={styles.reportHeader} aria-label="Report header">
      <div>
        <p>Industrial Incident Report</p>
        <h2>{incidentId}</h2>
        <span>Generated {generatedAt}</span>
      </div>
      <StatusBadge tone={status === "completed" ? "success" : "neutral"}>{status}</StatusBadge>
    </section>
  );
}
