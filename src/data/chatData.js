export const assistantPageHeader = {
  title: "AI Safety Assistant",
  description: "Ask questions about factory safety, operational risks, and recommendations.",
};

export const conversations = [
  {
    id: "boiler-room-inspection",
    title: "Boiler Room Inspection",
    meta: "Low risk review",
  },
  {
    id: "morning-safety-check",
    title: "Morning Safety Check",
    meta: "Shift readiness",
  },
  {
    id: "gas-leak-analysis",
    title: "Gas Leak Analysis",
    meta: "Sensor follow-up",
  },
  {
    id: "assembly-status",
    title: "Assembly Status",
    meta: "Floor conditions",
  },
  {
    id: "worker-safety",
    title: "Worker Safety",
    meta: "Occupancy review",
  },
];

export const chatMessages = [
  {
    id: "question-boiler-room",
    author: "User",
    role: "user",
    text: "Is Boiler Room safe?",
  },
  {
    id: "answer-boiler-room",
    author: "Assistant",
    role: "assistant",
    text: "Current conditions indicate a LOW RISK.",
    metrics: [
      { label: "Gas Level", value: "34%" },
      { label: "Temperature", value: "39°C" },
      { label: "Workers Present", value: "5" },
    ],
    recommendation: {
      title: "Recommendation",
      details: ["Continue monitoring.", "No immediate action required."],
    },
  },
];

export const suggestionQuestions = [
  "Is Boiler Room safe?",
  "Show today's alerts",
  "Which zone has highest risk?",
  "Generate safety summary",
  "How many workers are inside?",
];

export const assistantStatus = {
  name: "SafeZone Assistant",
  state: "Online",
};

export const factoryInfo = {
  factoryStatus: "Safe",
  selectedZone: "Boiler Room",
  currentRisk: "Low",
};
