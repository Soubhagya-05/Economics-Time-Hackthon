import styles from "../Simulation.module.css";

export default function InfoPanel({ info }) {
  const rows = [
    ["Estimated Duration", info.estimatedDuration],
    ["Simulation Status", info.simulationStatus],
    ["Progress", info.progress],
    ["Current Risk", info.currentRisk],
    ["Current Stage", info.currentStage],
    ["Current Scenario", info.currentScenario],
    ["Prepared By", info.preparedBy],
    ["Version", info.version],
  ];

  return (
    <aside className={styles.infoPanel} aria-labelledby="simulation-info-title">
      <h2 id="simulation-info-title">Simulation Information</h2>
      <div className={styles.infoRows}>
        {rows.map(([label, value]) => (
          <div className={styles.infoRow} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </aside>
  );
}
