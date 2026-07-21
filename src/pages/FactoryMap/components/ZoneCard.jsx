import { Boxes, Factory, FlaskConical, Monitor, Thermometer, Warehouse, Wrench, Zap } from "lucide-react";
import StatusBadge from "../../../components/common/StatusBadge/StatusBadge.jsx";
import styles from "../FactoryMap.module.css";

const iconMap = {
  boxes: Boxes,
  factory: Factory,
  flask: FlaskConical,
  monitor: Monitor,
  thermometer: Thermometer,
  warehouse: Warehouse,
  wrench: Wrench,
  zap: Zap,
};

const statusToneMap = {
  safe: "success",
  warning: "warning",
  critical: "danger",
  offline: "neutral",
};

const statusLabelMap = {
  safe: "Safe",
  warning: "Warning",
  critical: "Critical",
  offline: "Offline",
};

export default function ZoneCard({ zone, isSelected, onSelect }) {
  const Icon = iconMap[zone.icon] ?? Factory;
  const selectedClassName = isSelected ? styles.zoneCardSelected : "";

  return (
    <button
      className={`${styles.zoneCard} ${styles[zone.status]} ${selectedClassName}`}
      type="button"
      onClick={() => onSelect(zone.id)}
      aria-pressed={isSelected}
    >
      <span className={styles.zoneIcon} aria-hidden="true">
        <Icon size={20} strokeWidth={2} />
      </span>
      <span className={styles.zoneHeader}>
        <span className={styles.zoneName}>{zone.name}</span>
        <StatusBadge tone={statusToneMap[zone.status]}>{statusLabelMap[zone.status]}</StatusBadge>
      </span>
      <span className={styles.zoneRisk}>
        <span>Current Risk</span>
        <strong>{zone.risk}</strong>
      </span>
    </button>
  );
}
