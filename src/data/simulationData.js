export const simulationHeader = {
  title: "Simulation Center",
  description: "Simulate industrial incidents and observe system behaviour before real-world failures occur.",
};

export const scenarios = [
  {
    id: "gas-leak",
    title: "Gas Leak",
    description: "Simulate hazardous gas leakage.",
    icon: "gauge",
  },
  {
    id: "fire",
    title: "Fire",
    description: "Industrial fire emergency.",
    icon: "flame",
  },
  {
    id: "chemical-spill",
    title: "Chemical Spill",
    description: "Chemical contamination event.",
    icon: "flask",
  },
  {
    id: "machine-failure",
    title: "Machine Failure",
    description: "Critical equipment malfunction.",
    icon: "cog",
  },
];

export const configurationFields = {
  factoryZone: {
    id: "factory-zone",
    label: "Factory Zone",
    type: "select",
    defaultValue: "Boiler Room",
    options: ["Boiler Room", "Assembly Floor", "Chemical Storage", "Loading Bay"],
  },
  severity: {
    id: "severity",
    label: "Severity",
    type: "select",
    defaultValue: "High",
    options: ["Low", "Medium", "High", "Critical"],
  },
  workersPresent: {
    id: "workers-present",
    label: "Workers Present",
    type: "slider",
    defaultValue: 42,
    min: 0,
    max: 100,
  },
  simulationSpeed: {
    id: "simulation-speed",
    label: "Simulation Speed",
    type: "select",
    defaultValue: "Normal",
    options: ["Slow", "Normal", "Fast", "Emergency"],
  },
  weather: {
    id: "weather",
    label: "Weather",
    type: "select",
    defaultValue: "Normal",
    options: ["Normal", "Windy", "Rain", "Extreme Heat"],
  },
};

export const riskProfiles = {
  idle: {
    score: 18,
    label: "Low",
    factoryStatus: "Safe",
    factoryTone: "success",
    zoneStatus: "warning",
    safetyScore: 76,
  },
  low: {
    score: 25,
    label: "Low",
    factoryStatus: "Safe",
    factoryTone: "success",
    zoneStatus: "safe",
    safetyScore: 88,
  },
  medium: {
    score: 40,
    label: "Medium",
    factoryStatus: "Monitoring",
    factoryTone: "warning",
    zoneStatus: "warning",
    safetyScore: 72,
  },
  high: {
    score: 65,
    label: "High",
    factoryStatus: "Warning",
    factoryTone: "warning",
    zoneStatus: "critical",
    safetyScore: 48,
  },
  critical: {
    score: 90,
    label: "Critical",
    factoryStatus: "Emergency",
    factoryTone: "danger",
    zoneStatus: "critical",
    safetyScore: 21,
  },
};

export const defaultSensorValues = {
  gas: "42 ppm",
  temperature: "78 C",
  pressure: "6.8 bar",
  humidity: "44%",
};

export const simulationStages = [
  {
    id: "started",
    title: "Simulation Started",
    status: "Running",
    progress: 15,
    riskProfile: "low",
    sensorValues: {
      gas: "25%",
      temperature: "39 C",
      pressure: "Stable",
      humidity: "44%",
    },
    timelineEvent: "Simulation Started",
    assistantMessage: {
      text: "Warning: Gas concentration monitoring has started.",
      metrics: [
        { label: "Risk Level", value: "Low" },
        { label: "Gas Level", value: "25%" },
      ],
      recommendation: {
        title: "Recommendation",
        details: ["Continue monitoring Boiler Room conditions."],
      },
    },
  },
  {
    id: "gas-increasing",
    title: "Gas Increasing",
    status: "Running",
    progress: 40,
    riskProfile: "medium",
    sensorValues: {
      gas: "40%",
      temperature: "39 C",
      pressure: "Increasing",
      humidity: "44%",
    },
    timelineEvent: "Gas Increasing",
    assistantMessage: {
      text: "Warning: Gas concentration increasing.",
      metrics: [
        { label: "Risk Level", value: "Medium" },
        { label: "Pressure", value: "Increasing" },
      ],
      recommendation: {
        title: "Recommendation",
        details: ["Prepare evacuation teams and continue active monitoring."],
      },
    },
  },
  {
    id: "workers-detected",
    title: "Workers Detected",
    status: "Running",
    progress: 65,
    riskProfile: "high",
    sensorValues: {
      gas: "65%",
      temperature: "Increasing",
      pressure: "Rising",
      humidity: "44%",
    },
    timelineEvent: "Workers Detected",
    assistantMessage: {
      text: "Warning: Workers detected while gas concentration is high.",
      metrics: [
        { label: "Risk Level", value: "High" },
        { label: "Gas Level", value: "65%" },
      ],
      recommendation: {
        title: "Recommendation",
        details: ["Begin controlled evacuation and restrict zone access."],
      },
    },
  },
  {
    id: "emergency-trigger",
    title: "Emergency Trigger",
    status: "Running",
    progress: 90,
    riskProfile: "critical",
    sensorValues: {
      gas: "90%",
      temperature: "Increasing",
      pressure: "Critical",
      humidity: "44%",
    },
    timelineEvent: "Emergency Trigger",
    alert: {
      incident: "Gas Level Critical",
      severity: "High",
      status: "Open",
    },
    assistantMessage: {
      text: "Emergency: Gas levels have reached a critical threshold.",
      metrics: [
        { label: "Risk Level", value: "Critical" },
        { label: "Pressure", value: "Critical" },
      ],
      recommendation: {
        title: "Recommendation",
        details: ["Evacuate workers, stop machinery, and notify emergency teams."],
      },
    },
  },
  {
    id: "completed",
    title: "Simulation Finished",
    status: "Completed",
    progress: 100,
    riskProfile: "critical",
    sensorValues: {
      gas: "90%",
      temperature: "Increasing",
      pressure: "Critical",
      humidity: "44%",
    },
    timelineEvent: "Simulation Finished",
    assistantMessage: {
      text: "Simulation completed. Incident report is ready for review.",
      metrics: [
        { label: "Risk Level", value: "Critical" },
        { label: "Status", value: "Completed" },
      ],
      recommendation: {
        title: "Recommendation",
        details: ["Review the report and confirm emergency response readiness."],
      },
    },
  },
];

export const expectedTimeline = [
  "Simulation Started",
  "Gas Increasing",
  "Pressure Rising",
  "Workers Detected",
  "Risk Escalation",
  "Emergency Trigger",
];

export const expectedActions = [
  "Alert Supervisor",
  "Evacuate Workers",
  "Stop Machinery",
  "Generate Incident Report",
  "Notify Emergency Team",
];

export const simulationInfo = {
  estimatedDuration: "12 minutes",
  simulationStatus: "Ready",
  currentScenario: "Gas Leak",
  preparedBy: "SafeZone Officer",
  version: "5A.1",
};
