import { Search } from "lucide-react";
import Button from "../../../components/common/Button/Button.jsx";
import Card from "../../../components/common/Card/Card.jsx";
import StatusBadge from "../../../components/common/StatusBadge/StatusBadge.jsx";
import styles from "../FactoryMap.module.css";
import ActivityTimeline from "./ActivityTimeline.jsx";
import SensorCard from "./SensorCard.jsx";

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

function getZoneSensors(zone) {
  return [
    { label: "Gas Level", value: zone.gas },
    { label: "Temperature", value: zone.temperature },
    { label: "Pressure", value: zone.pressure },
    { label: "Humidity", value: zone.humidity },
    { label: "Workers Present", value: zone.workers },
    { label: "Maintenance Status", value: zone.maintenanceStatus },
    { label: "Machine Status", value: zone.machineStatus },
    { label: "Current Risk", value: zone.risk },
    { label: "Overall Safety Score", value: `${zone.safetyScore}/100` },
  ];
}

export default function ZoneDetailPanel({ zone }) {
  const sensors = getZoneSensors(zone);

  return (
    <aside className={styles.detailPanel} aria-labelledby="selected-zone-title">
      <Card>
        <div className={styles.detailHeader}>
          <div>
            <p>Selected Zone</p>
            <h2 id="selected-zone-title">{zone.name}</h2>
          </div>
          <StatusBadge tone={statusToneMap[zone.status]}>{statusLabelMap[zone.status]}</StatusBadge>
        </div>

        <div className={styles.sensorGrid} aria-label={`${zone.name} sensor values`}>
          {sensors.map((sensor) => (
            <SensorCard key={sensor.label} label={sensor.label} value={sensor.value} />
          ))}
        </div>

        <section className={styles.detailSection} aria-labelledby="recent-activity-title">
          <h3 id="recent-activity-title">Recent Activity</h3>
          <ActivityTimeline activity={zone.activityHistory} />
        </section>

        <section className={styles.detailSection} aria-labelledby="ai-summary-title">
          <h3 id="ai-summary-title">AI Safety Summary</h3>
          <p className={styles.aiSummary}>{zone.aiSummary}</p>
        </section>

        <div className={styles.panelFooter}>
          <Button icon={Search}>Inspect Zone</Button>
        </div>
      </Card>
    </aside>
  );
}
