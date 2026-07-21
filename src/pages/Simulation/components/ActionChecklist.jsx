import { Check } from "lucide-react";
import styles from "../Simulation.module.css";

export default function ActionChecklist({ actions }) {
  return (
    <ul className={styles.checklist}>
      {actions.map((action) => (
        <li className={styles.checkItem} key={action}>
          <span className={styles.checkIcon} aria-hidden="true">
            <Check size={16} strokeWidth={2.4} />
          </span>
          <span>{action}</span>
        </li>
      ))}
    </ul>
  );
}
