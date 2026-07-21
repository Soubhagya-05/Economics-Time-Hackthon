import {
  configurationFields,
  defaultSensorValues,
  riskProfiles,
  scenarios,
  simulationStages,
} from "../data/simulationData.js";

export const SIMULATION_STAGE_DELAY_MS = 3000;

const simulationSpeedDelayMap = {
  Slow: 5000,
  Normal: SIMULATION_STAGE_DELAY_MS,
  Fast: 1600,
  Emergency: 800,
};

export function getInitialConfigurationValues() {
  return Object.fromEntries(
    Object.values(configurationFields).map((field) => [field.id, field.defaultValue]),
  );
}

export function getScenarioById(scenarioId) {
  return scenarios.find((scenario) => scenario.id === scenarioId) ?? scenarios[0];
}

export function getZoneIdForName(zoneName) {
  const zoneIdMap = {
    "Assembly Floor": "assembly",
    "Boiler Room": "boiler-room",
    "Chemical Storage": "chemical-zone",
    "Loading Bay": "warehouse",
  };

  return zoneIdMap[zoneName] ?? "boiler-room";
}

export function createInitialSimulationState() {
  const configuration = getInitialConfigurationValues();
  const idleRisk = riskProfiles.idle;
  const scenario = getScenarioById(scenarios[0].id);

  return {
    status: "Ready",
    selectedScenarioId: scenario.id,
    currentScenario: scenario.title,
    currentStage: "Ready",
    currentRiskScore: idleRisk.score,
    currentRiskLevel: idleRisk.label,
    factoryStatus: idleRisk.factoryStatus,
    factoryTone: idleRisk.factoryTone,
    currentZoneId: getZoneIdForName(configuration["factory-zone"]),
    currentZone: configuration["factory-zone"],
    currentZoneStatus: idleRisk.zoneStatus,
    safetyScore: idleRisk.safetyScore,
    sensorValues: defaultSensorValues,
    timelineEvents: [],
    alerts: [],
    assistantMessages: [],
    workersPresent: Number(configuration["workers-present"]),
    progress: 0,
    activeStageIndex: -1,
    configuration,
  };
}

export function createStartedSimulationState(state) {
  const scenario = getScenarioById(state.selectedScenarioId);

  return {
    ...createInitialSimulationState(),
    status: "Running",
    selectedScenarioId: scenario.id,
    currentScenario: scenario.title,
    currentStage: "Initializing",
    currentZoneId: getZoneIdForName(state.configuration["factory-zone"]),
    currentZone: state.configuration["factory-zone"],
    workersPresent: Number(state.configuration["workers-present"]),
    configuration: state.configuration,
  };
}

export function getSimulationStageDelay(configuration, activeStageIndex) {
  if (activeStageIndex === -1) {
    return 120;
  }

  return simulationSpeedDelayMap[configuration["simulation-speed"]] ?? SIMULATION_STAGE_DELAY_MS;
}

export function applySimulationStage(state, stageIndex) {
  const stage = simulationStages[stageIndex];

  if (!stage) {
    return state;
  }

  const riskProfile = riskProfiles[stage.riskProfile] ?? riskProfiles.idle;
  const timestamp = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  const timelineEvents = stage.timelineEvent
    ? [...state.timelineEvents, { time: timestamp, event: stage.timelineEvent }]
    : state.timelineEvents;

  const alerts = stage.alert
    ? [
        {
          id: `simulation-${stage.id}`,
          time: timestamp,
          zone: state.currentZone,
          ...stage.alert,
        },
        ...state.alerts,
      ]
    : state.alerts;

  const assistantMessages = stage.assistantMessage
    ? [
        ...state.assistantMessages,
        {
          id: `simulation-message-${stage.id}`,
          author: "Assistant",
          role: "assistant",
          ...stage.assistantMessage,
        },
      ]
    : state.assistantMessages;

  return {
    ...state,
    status: stage.status,
    currentStage: stage.title,
    currentRiskScore: riskProfile.score,
    currentRiskLevel: riskProfile.label,
    factoryStatus: riskProfile.factoryStatus,
    factoryTone: riskProfile.factoryTone,
    currentZoneStatus: riskProfile.zoneStatus,
    safetyScore: riskProfile.safetyScore,
    sensorValues: stage.sensorValues,
    timelineEvents,
    alerts,
    assistantMessages,
    progress: stage.progress,
    activeStageIndex: stageIndex,
  };
}

export function getNextStageIndex(activeStageIndex) {
  return activeStageIndex + 1;
}

export function hasNextStage(activeStageIndex) {
  return getNextStageIndex(activeStageIndex) < simulationStages.length;
}
