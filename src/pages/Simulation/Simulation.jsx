import { useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer/PageContainer.jsx";
import {
  configurationFields,
  expectedActions,
  scenarios,
  simulationHeader,
  simulationInfo,
} from "../../data/simulationData.js";
import { useSimulation } from "../../hooks/useSimulation.js";
import ActionChecklist from "./components/ActionChecklist.jsx";
import ControlPanel from "./components/ControlPanel.jsx";
import InfoPanel from "./components/InfoPanel.jsx";
import ScenarioCard from "./components/ScenarioCard.jsx";
import SimulationForm from "./components/SimulationForm.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import Timeline from "./components/Timeline.jsx";
import styles from "./Simulation.module.css";

const simulationStages = [
  {
    progress: 20,
    gas: 25,
    temperature: 30,
    pressure: 20,
    riskScore: 20,
    factoryStatus: "Safe",
    timelineEvent: "Simulation Started",
  },
  {
    progress: 40,
    gas: 40,
    temperature: 35,
    pressure: 30,
    riskScore: 40,
    factoryStatus: "Warning",
    timelineEvent: "Gas Increasing",
    alert: {
      incident: "Medium Risk",
      severity: "Medium",
      status: "Monitoring",
    },
  },
  {
    progress: 60,
    gas: 60,
    temperature: 45,
    pressure: 50,
    riskScore: 60,
    factoryStatus: "Warning",
    timelineEvent: "Workers Entered Zone",
    alert: {
      incident: "High Gas Level",
      severity: "High",
      status: "Open",
    },
  },
  {
    progress: 80,
    gas: 80,
    temperature: 55,
    pressure: 70,
    riskScore: 80,
    factoryStatus: "Critical",
    timelineEvent: "Emergency Triggered",
    alert: {
      incident: "Critical Risk",
      severity: "Critical",
      status: "Open",
    },
  },
  {
    progress: 100,
    gas: 95,
    temperature: 70,
    pressure: 90,
    riskScore: 95,
    factoryStatus: "Critical",
    timelineEvent: "Simulation Completed",
    isComplete: true,
  },
];

function getCurrentTime() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

export default function Simulation() {
  const navigate = useNavigate();
  const simulation = useSimulation();
  const intervalRef = useRef(null);
  const stageIndexRef = useRef(0);
  const selectedZoneRef = useRef(simulation.selectedZone);

  selectedZoneRef.current = simulation.selectedZone;

  const clearSimulationInterval = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const applyStage = useCallback(() => {
    const stage = simulationStages[stageIndexRef.current];

    if (!stage) {
      clearSimulationInterval();
      return;
    }

    const eventTime = getCurrentTime();

    simulation.updateSensors({
      gas: stage.gas,
      temperature: stage.temperature,
      pressure: stage.pressure,
    });
    simulation.updateRisk(stage.riskScore, stage.factoryStatus);
    simulation.addTimelineEvent({
      time: eventTime,
      event: stage.timelineEvent,
    });

    if (stage.alert) {
      simulation.addAlert({
        id: `${stage.progress}-${stage.alert.incident}`,
        time: eventTime,
        zone: selectedZoneRef.current,
        incident: stage.alert.incident,
        severity: stage.alert.severity,
        status: stage.alert.status,
      });
    }

    stageIndexRef.current += 1;

    if (stage.isComplete) {
      simulation.enableReport();
      clearSimulationInterval();
    }
  }, [
    clearSimulationInterval,
    simulation,
  ]);

  const startSimulationInterval = useCallback(() => {
    if (intervalRef.current) return;

    intervalRef.current = window.setInterval(applyStage, 2000);
  }, [applyStage]);

  useEffect(() => clearSimulationInterval, [clearSimulationInterval]);

  const controlActions = [
    { id: "run", label: "Run Simulation", enabled: simulation.canRun },
    { id: "pause", label: "Pause", enabled: simulation.canPause },
    { id: "resume", label: "Resume", enabled: simulation.canResume },
    { id: "reset", label: "Reset", enabled: simulation.canReset },
    { id: "report", label: "Generate Report", enabled: simulation.canGenerateReport },
  ];
  const summary = {
    scenario: simulation.currentScenario,
    selectedZone: simulation.currentZone,
    workers: String(simulation.workersPresent),
    severity: simulation.currentRiskLevel,
    estimatedRisk: `${simulation.currentRiskScore}%`,
    progress: `${simulation.progress}%`,
  };
  const info = {
    ...simulationInfo,
    simulationStatus: simulation.status,
    currentStage: simulation.currentStage,
    currentScenario: simulation.currentScenario,
    progress: `${simulation.progress}%`,
    currentRisk: simulation.currentRiskLevel,
  };

  function handleControlAction(actionId) {
    const actionMap = {
      pause: () => {
        clearSimulationInterval();
        simulation.pauseSimulation();
      },
      report: () => navigate("/reports"),
      reset: () => {
        clearSimulationInterval();
        stageIndexRef.current = 0;
        simulation.resetSimulation();
      },
      resume: () => {
        simulation.resumeSimulation();
        startSimulationInterval();
      },
      run: () => {
        clearSimulationInterval();
        stageIndexRef.current = 0;
        simulation.startSimulation();
        startSimulationInterval();
      },
    };

    actionMap[actionId]?.();
  }

  return (
    <PageContainer
      title={simulationHeader.title}
      description={simulationHeader.description}
    >
      <div className={styles.simulationLayout}>
        <div className={styles.mainColumn}>
          <section className={styles.sectionCard} aria-labelledby="scenario-selection-title">
            <div className={styles.sectionHeader}>
              <h2 id="scenario-selection-title">Scenario Selection</h2>
              <p>Choose one industrial incident profile to prepare the simulation workspace.</p>
            </div>
            <div className={styles.scenarioGrid}>
              {scenarios.map((scenario) => (
                <ScenarioCard
                  key={scenario.id}
                  scenario={scenario}
                  isSelected={scenario.id === simulation.selectedScenarioId}
                  onSelect={simulation.setScenario}
                />
              ))}
            </div>
          </section>

          <section className={styles.sectionCard} aria-labelledby="simulation-configuration-title">
            <div className={styles.sectionHeader}>
              <h2 id="simulation-configuration-title">Simulation Configuration</h2>
              <p>Set operating assumptions for the selected training run.</p>
            </div>
            <SimulationForm
              fields={configurationFields}
              values={simulation.configuration}
              onChange={simulation.updateConfiguration}
            />
          </section>

          <section className={styles.sectionCard} aria-labelledby="simulation-progress-title">
            <div className={styles.sectionHeader}>
              <h2 id="simulation-progress-title">Simulation Status</h2>
              <p>{simulation.currentStage}</p>
            </div>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Simulation progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={simulation.progress}
            >
              <span className={styles.progressBar} style={{ "--simulation-progress": `${simulation.progress}%` }} />
            </div>
          </section>

          <section className={styles.sectionCard} aria-labelledby="simulation-summary-title">
            <div className={styles.sectionHeader}>
              <h2 id="simulation-summary-title">Simulation Summary</h2>
              <p>Review the prepared scenario before running the simulation.</p>
            </div>
            <SummaryCard summary={summary} />
          </section>

          <section className={styles.sectionCard} aria-labelledby="control-panel-title">
            <div className={styles.sectionHeader}>
              <h2 id="control-panel-title">Control Panel</h2>
              <p>Simulation controls are prepared for the next implementation phase.</p>
            </div>
            <ControlPanel actions={controlActions} onAction={handleControlAction} />
          </section>

          <section className={styles.sectionCard} aria-labelledby="simulation-preview-title">
            <div className={styles.sectionHeader}>
              <h2 id="simulation-preview-title">Simulation Preview</h2>
              <p>Expected event sequence and recommended safety actions.</p>
            </div>
            <div className={styles.previewGrid}>
              <section aria-labelledby="expected-events-title">
                <div className={styles.sectionHeader}>
                  <h2 id="expected-events-title">Expected Events Timeline</h2>
                </div>
                <Timeline
                  events={
                    simulation.timelineEvents.length
                      ? simulation.timelineEvents.map((event) => event.event)
                      : ["Waiting for simulation"]
                  }
                />
              </section>

              <section aria-labelledby="expected-actions-title">
                <div className={styles.sectionHeader}>
                  <h2 id="expected-actions-title">Expected AI Actions</h2>
                </div>
                <ActionChecklist actions={expectedActions} />
              </section>
            </div>
          </section>
        </div>

        <InfoPanel info={info} />
      </div>
    </PageContainer>
  );
}
