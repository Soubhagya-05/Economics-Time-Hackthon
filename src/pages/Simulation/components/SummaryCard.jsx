import styles from "../Simulation.module.css";

export default function SummaryCard({ summary }) {
  const rows = [
    ["Scenario", summary.scenario],
    ["Selected Zone", summary.selectedZone],
    ["Workers", summary.workers],
    ["Severity", summary.severity],
    ["Estimated Risk", summary.estimatedRisk],
    ["Progress", summary.progress],
  ];

  return (
    <div className={styles.summaryGrid}>
      {rows.map(([label, value]) => (
        <div className={styles.summaryRow} key={label}>
          <span>{label}</span>
          <strong className={label === "Estimated Risk" ? styles.riskValue : undefined}>{value}</strong>
        </div>
      ))}
    </div>
  );
}
