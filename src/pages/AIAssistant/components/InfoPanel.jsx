import { ChevronDown, ChevronUp, ShieldCheck } from "lucide-react";
import { useState } from "react";
import styles from "../AIAssistant.module.css";

export default function InfoPanel({ info, lastUpdated }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const ToggleIcon = isExpanded ? ChevronUp : ChevronDown;

  return (
    <aside className={styles.infoPanel} aria-label="Factory status panel">
      <button
        className={styles.infoToggle}
        type="button"
        aria-expanded={isExpanded}
        aria-controls="assistant-info-panel"
        onClick={() => setIsExpanded((current) => !current)}
      >
        <span className={styles.infoSummary}>
          <span className={styles.infoIcon} aria-hidden="true">
            <ShieldCheck size={18} strokeWidth={2.2} />
          </span>
          <span>
            <h2>Factory Status</h2>
          </span>
        </span>
        <ToggleIcon size={18} strokeWidth={2.2} aria-hidden="true" />
      </button>

      {isExpanded ? (
        <div className={styles.infoBody} id="assistant-info-panel">
          <div className={styles.infoRow}>
            <span>Factory Status</span>
            <strong className={styles.safeValue}>{info.factoryStatus}</strong>
          </div>
          <div className={styles.infoRow}>
            <span>Selected Zone</span>
            <strong>{info.selectedZone}</strong>
          </div>
          <div className={styles.infoRow}>
            <span>Current Risk</span>
            <strong>{info.currentRisk}</strong>
          </div>
          <div className={styles.infoRow}>
            <span>Last Updated</span>
            <strong>{lastUpdated}</strong>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
