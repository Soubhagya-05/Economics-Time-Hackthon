/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useMemo, useState } from "react";

const initialSensorData = {
  gas: 25,
  temperature: 32,
  pressure: 18,
  humidity: 40,
};

const initialConfiguration = {
  "factory-zone": "Boiler Room",
  severity: "High",
  "workers-present": 12,
  "simulation-speed": "Normal",
  weather: "Normal",
};

const scenarioTitlesById = {
  "chemical-spill": "Chemical Spill",
  fire: "Fire",
  "gas-leak": "Gas Leak",
  "machine-failure": "Machine Failure",
};

export const initialSimulationState = {
  simulationStatus: "idle",
  currentScenario: "Gas Leak",
  selectedZone: "Boiler Room",
  riskScore: 18,
  factoryStatus: "Safe",
  sensorData: initialSensorData,
  workersPresent: 12,
  alerts: [],
  timeline: [],
  aiMessages: [],
  reportReady: false,
};

export const SimulationContext = createContext(null);

function getRiskLevel(score) {
  if (score >= 80) return "Critical";
  if (score >= 60) return "High";
  if (score >= 35) return "Medium";
  return "Low";
}

function formatSensorValue(sensorName, value) {
  const suffixBySensor = {
    gas: " ppm",
    humidity: "%",
    pressure: " bar",
    temperature: " C",
  };

  return `${value}${suffixBySensor[sensorName] ?? ""}`;
}

function getZoneId(zoneName) {
  return zoneName.toLowerCase().replace(/\s+/g, "-");
}

export function SimulationProvider({ children }) {
  const [simulationStatus, setSimulationStatus] = useState(initialSimulationState.simulationStatus);
  const [currentScenario, setCurrentScenario] = useState(initialSimulationState.currentScenario);
  const [selectedZone, setSelectedZone] = useState(initialSimulationState.selectedZone);
  const [riskScore, setRiskScore] = useState(initialSimulationState.riskScore);
  const [factoryStatus, setFactoryStatus] = useState(initialSimulationState.factoryStatus);
  const [sensorData, setSensorData] = useState(initialSimulationState.sensorData);
  const [workersPresent, setWorkersPresent] = useState(initialSimulationState.workersPresent);
  const [alerts, setAlerts] = useState(initialSimulationState.alerts);
  const [timeline, setTimeline] = useState(initialSimulationState.timeline);
  const [aiMessages, setAiMessages] = useState(initialSimulationState.aiMessages);
  const [reportReady, setReportReady] = useState(initialSimulationState.reportReady);

  const startSimulation = useCallback(() => {
    setRiskScore(initialSimulationState.riskScore);
    setFactoryStatus(initialSimulationState.factoryStatus);
    setSensorData(initialSimulationState.sensorData);
    setAlerts(initialSimulationState.alerts);
    setTimeline(initialSimulationState.timeline);
    setAiMessages(initialSimulationState.aiMessages);
    setReportReady(initialSimulationState.reportReady);
    setSimulationStatus("running");
  }, []);

  const pauseSimulation = useCallback(() => {
    setSimulationStatus("paused");
  }, []);

  const resumeSimulation = useCallback(() => {
    setSimulationStatus("running");
  }, []);

  const resetSimulation = useCallback(() => {
    setSimulationStatus(initialSimulationState.simulationStatus);
    setCurrentScenario(initialSimulationState.currentScenario);
    setSelectedZone(initialSimulationState.selectedZone);
    setRiskScore(initialSimulationState.riskScore);
    setFactoryStatus(initialSimulationState.factoryStatus);
    setSensorData(initialSimulationState.sensorData);
    setWorkersPresent(initialSimulationState.workersPresent);
    setAlerts(initialSimulationState.alerts);
    setTimeline(initialSimulationState.timeline);
    setAiMessages(initialSimulationState.aiMessages);
    setReportReady(initialSimulationState.reportReady);
  }, []);

  const updateRisk = useCallback((nextRiskScore, nextFactoryStatus) => {
    setRiskScore(nextRiskScore);

    if (nextFactoryStatus) {
      setFactoryStatus(nextFactoryStatus);
    }
  }, []);

  const updateSensors = useCallback((nextSensorData) => {
    setSensorData((currentSensorData) => ({
      ...currentSensorData,
      ...nextSensorData,
    }));
  }, []);

  const addAlert = useCallback((alert) => {
    setAlerts((currentAlerts) => [...currentAlerts, alert]);
  }, []);

  const addTimelineEvent = useCallback((event) => {
    setTimeline((currentTimeline) => [...currentTimeline, event]);
  }, []);

  const addAIMessage = useCallback((message) => {
    setAiMessages((currentMessages) => [...currentMessages, message]);
  }, []);

  const enableReport = useCallback(() => {
    setSimulationStatus("completed");
    setReportReady(true);
  }, []);

  const setScenario = useCallback((scenarioIdOrTitle) => {
    setCurrentScenario(scenarioTitlesById[scenarioIdOrTitle] ?? scenarioIdOrTitle);
  }, []);

  const updateConfiguration = useCallback((fieldId, valueToUpdate) => {
    if (fieldId === "factory-zone") {
      setSelectedZone(valueToUpdate);
    }

    if (fieldId === "workers-present") {
      setWorkersPresent(Number(valueToUpdate));
    }
  }, []);

  const value = useMemo(() => {
    const currentRiskLevel = getRiskLevel(riskScore);
    const latestTimelineEvent = timeline.at(-1);
    const sensorValues = {
      gas: formatSensorValue("gas", sensorData.gas),
      temperature: formatSensorValue("temperature", sensorData.temperature),
      pressure: formatSensorValue("pressure", sensorData.pressure),
      humidity: formatSensorValue("humidity", sensorData.humidity),
    };

    return {
      simulationStatus,
      currentScenario,
      selectedZone,
      riskScore,
      factoryStatus,
      sensorData,
      workersPresent,
      alerts,
      timeline,
      aiMessages,
      reportReady,
      startSimulation,
      pauseSimulation,
      resumeSimulation,
      resetSimulation,
      updateRisk,
      updateSensors,
      addAlert,
      addTimelineEvent,
      addAIMessage,
      enableReport,
      status: simulationStatus,
      currentZone: selectedZone,
      currentZoneId: getZoneId(selectedZone),
      currentZoneStatus:
        factoryStatus === "Critical" ? "critical" : factoryStatus === "Warning" ? "warning" : "safe",
      currentRiskScore: riskScore,
      currentRiskLevel,
      factoryTone: factoryStatus === "Safe" ? "success" : "warning",
      sensorValues,
      safetyScore: Math.max(0, 100 - riskScore),
      timelineEvents: timeline,
      assistantMessages: aiMessages,
      progress: Math.min(timeline.length * 20, 100),
      currentStage:
        latestTimelineEvent?.event ??
        (simulationStatus === "idle" ? "Waiting for simulation" : simulationStatus),
      selectedScenarioId: getZoneId(currentScenario),
      configuration: {
        ...initialConfiguration,
        "factory-zone": selectedZone,
        "workers-present": workersPresent,
      },
      canRun: simulationStatus === "idle" || simulationStatus === "completed",
      canPause: simulationStatus === "running",
      canResume: simulationStatus === "paused",
      canReset: simulationStatus !== "idle",
      canGenerateReport: reportReady,
      runSimulation: startSimulation,
      setScenario,
      updateConfiguration,
    };
  }, [
    addAIMessage,
    addAlert,
    addTimelineEvent,
    aiMessages,
    alerts,
    currentScenario,
    enableReport,
    factoryStatus,
    pauseSimulation,
    reportReady,
    resetSimulation,
    resumeSimulation,
    riskScore,
    selectedZone,
    sensorData,
    setScenario,
    simulationStatus,
    startSimulation,
    timeline,
    updateConfiguration,
    updateRisk,
    updateSensors,
    workersPresent,
  ]);

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
}
