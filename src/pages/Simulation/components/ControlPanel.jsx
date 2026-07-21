import { FileText, Pause, Play, RotateCcw } from "lucide-react";
import styles from "../Simulation.module.css";

const actionIcons = {
  pause: Pause,
  report: FileText,
  reset: RotateCcw,
  resume: Play,
  run: Play,
};

export default function ControlPanel({ actions, onAction }) {
  return (
    <div className={styles.controlGrid}>
      {actions.map((action) => {
        const Icon = actionIcons[action.id] ?? Play;

        return (
          <button
            className={styles.controlButton}
            type="button"
            key={action.id}
            disabled={!action.enabled}
            onClick={() => onAction(action.id)}
          >
            <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
            <span>{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}
