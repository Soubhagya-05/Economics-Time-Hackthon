import { Cog, Flame, FlaskConical, Gauge } from "lucide-react";
import styles from "../Simulation.module.css";

const scenarioIcons = {
  cog: Cog,
  flame: Flame,
  flask: FlaskConical,
  gauge: Gauge,
};

export default function ScenarioCard({ scenario, isSelected, onSelect }) {
  const Icon = scenarioIcons[scenario.icon] ?? Gauge;
  const className = isSelected
    ? `${styles.scenarioCard} ${styles.scenarioCardSelected}`
    : styles.scenarioCard;

  return (
    <label className={className}>
      <span className={styles.scenarioTop}>
        <span className={styles.scenarioIcon} aria-hidden="true">
          <Icon size={21} strokeWidth={2.2} />
        </span>
        <input
          className={styles.scenarioRadio}
          type="radio"
          name="simulation-scenario"
          value={scenario.id}
          checked={isSelected}
          onChange={() => onSelect(scenario.id)}
        />
      </span>
      <span className={styles.scenarioBody}>
        <h3>{scenario.title}</h3>
        <p>{scenario.description}</p>
      </span>
      <span className={styles.scenarioLabel}>{isSelected ? "Selected" : "Select scenario"}</span>
    </label>
  );
}
