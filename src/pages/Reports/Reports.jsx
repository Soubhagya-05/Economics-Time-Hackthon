import { FileText, Printer } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/common/Button/Button.jsx";
import PageContainer from "../../components/layout/PageContainer/PageContainer.jsx";
import { useSimulation } from "../../hooks/useSimulation.js";
import AlertSection from "./components/AlertSection.jsx";
import AssessmentCard from "./components/AssessmentCard.jsx";
import RecommendationCard from "./components/RecommendationCard.jsx";
import ReportHeader from "./components/ReportHeader.jsx";
import SensorCard from "./components/SensorCard.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import TimelineSection from "./components/TimelineSection.jsx";
import styles from "./Reports.module.css";

function getRiskRecommendation(riskScore) {
  if (riskScore > 80) return "Evacuate immediately.";
  if (riskScore >= 60) return "Restrict worker entry.";
  if (riskScore >= 30) return "Schedule inspection.";
  return "Continue monitoring.";
}

function getOperationalImpact(riskScore) {
  if (riskScore > 80) return "High";
  if (riskScore >= 60) return "Elevated";
  if (riskScore >= 30) return "Moderate";
  return "Low";
}

function getImmediateAction(riskScore) {
  if (riskScore > 80) return "Evacuate affected zone.";
  if (riskScore >= 60) return "Restrict access and dispatch safety team.";
  if (riskScore >= 30) return "Schedule inspection and monitor readings.";
  return "Continue routine monitoring.";
}

function getIncidentId(currentScenario, selectedZone) {
  const normalizedScenario = currentScenario.replace(/\s+/g, "").toUpperCase().slice(0, 4);
  const normalizedZone = selectedZone.replace(/\s+/g, "").toUpperCase().slice(0, 4);

  return `SZ-${normalizedScenario}-${normalizedZone}`;
}

export default function Reports() {
  const navigate = useNavigate();
  const simulation = useSimulation();
  const generatedAt = new Date();
  const reportDate = new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(generatedAt);
  const reportTime = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(generatedAt);

  function handlePrint() {
    window.print();
  }

  if (!simulation.reportReady) {
    return (
      <PageContainer
        title="Incident Report"
        description="Automatically generated industrial safety incident report."
      >
        <section className={styles.emptyState} aria-labelledby="empty-report-title">
          <span className={styles.emptyIcon} aria-hidden="true">
            <FileText size={24} strokeWidth={2.2} />
          </span>
          <div>
            <h2 id="empty-report-title">No report generated yet.</h2>
            <p>Run and complete a simulation to generate the latest industrial incident report.</p>
          </div>
          <Button onClick={() => navigate("/simulation")}>Go to Simulation</Button>
        </section>
      </PageContainer>
    );
  }

  const summaryItems = [
    ["Incident ID", getIncidentId(simulation.currentScenario, simulation.selectedZone)],
    ["Current Date", reportDate],
    ["Current Time", reportTime],
    ["Scenario", simulation.currentScenario],
    ["Factory Zone", simulation.selectedZone],
    ["Simulation Status", simulation.simulationStatus],
    ["Overall Risk", `${simulation.riskScore}% ${simulation.currentRiskLevel}`],
  ];
  const sensorCards = [
    ["Gas Level", simulation.sensorValues.gas],
    ["Temperature", simulation.sensorValues.temperature],
    ["Pressure", simulation.sensorValues.pressure],
    ["Humidity", simulation.sensorValues.humidity],
  ];
  const assessment = {
    severity: simulation.currentRiskLevel,
    impact: getOperationalImpact(simulation.riskScore),
    action: getImmediateAction(simulation.riskScore),
  };

  return (
    <PageContainer
      title="Incident Report"
      description="Automatically generated industrial safety incident report."
      actions={
        <Button icon={Printer} onClick={handlePrint}>
          Download Report
        </Button>
      }
    >
      <div className={styles.reportShell}>
        <ReportHeader
          incidentId={summaryItems[0][1]}
          generatedAt={`${reportDate} at ${reportTime}`}
          status={simulation.simulationStatus}
        />

        <section className={styles.reportSection} aria-labelledby="incident-summary-title">
          <h2 id="incident-summary-title">Incident Summary</h2>
          <div className={styles.summaryGrid}>
            {summaryItems.map(([label, value]) => (
              <SummaryCard key={label} label={label} value={value} />
            ))}
          </div>
        </section>

        <section className={styles.reportSection} aria-labelledby="sensor-readings-title">
          <h2 id="sensor-readings-title">Sensor Readings</h2>
          <div className={styles.sensorGrid}>
            {sensorCards.map(([label, value]) => (
              <SensorCard key={label} label={label} value={value} />
            ))}
          </div>
        </section>

        <TimelineSection events={simulation.timeline} />
        <AlertSection alerts={simulation.alerts} />
        <RecommendationCard recommendation={getRiskRecommendation(simulation.riskScore)} />
        <AssessmentCard assessment={assessment} />
      </div>
    </PageContainer>
  );
}
