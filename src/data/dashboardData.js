import { Bot, ClipboardList, Map, Siren } from "lucide-react";

export const dashboardHeader = {
  title: "Dashboard",
  description: "Monitor your factory's operational safety in real time.",
};

export const dashboardSections = {
  recentAlerts: "Recent Alerts",
  recommendation: "Today's Recommendation",
  quickActions: "Quick Actions",
};

export const dashboardSummary = {
  factoryStatus: {
    title: "Overall Factory Status",
    status: "Safe",
    tone: "success",
    lastUpdatedLabel: "Last Updated",
  },
  riskScore: {
    title: "Overall Risk Score",
    value: "18%",
    progress: 18,
    detailLabel: "Risk Level",
    detailValue: "Low",
  },
  workersOnline: {
    title: "Workers Online",
    value: "148",
    detail: "12 currently inside restricted zones",
  },
  activeAlerts: {
    title: "Active Alerts",
    value: "3",
    details: ["2 Medium", "1 High"],
  },
};

export const recentAlerts = [
  {
    id: 1,
    time: "09:12",
    zone: "Boiler Room",
    incident: "Gas Increasing",
    severity: "High",
    status: "Open",
  },
  {
    id: 2,
    time: "09:26",
    zone: "Storage",
    incident: "Temperature Spike",
    severity: "Medium",
    status: "Monitoring",
  },
  {
    id: 3,
    time: "09:44",
    zone: "Assembly",
    incident: "Helmet Missing",
    severity: "Low",
    status: "Resolved",
  },
];

export const recommendation = {
  title: "Boiler Room requires continued monitoring",
  content:
    "Routine monitoring indicates stable operating conditions. Continue observing Boiler Room where gas levels are gradually increasing.",
  actionLabel: "View Details",
  actionPath: "/map",
};

export const quickActions = [
  {
    title: "Run Simulation",
    description: "Open Simulation Center",
    buttonLabel: "Run Simulation",
    path: "/simulation",
    icon: Siren,
  },
  {
    title: "View Factory Map",
    description: "Inspect live factory zones",
    buttonLabel: "View Map",
    path: "/map",
    icon: Map,
  },
  {
    title: "AI Assistant",
    description: "Ask safety questions",
    buttonLabel: "Ask Assistant",
    path: "/assistant",
    icon: Bot,
  },
  {
    title: "Generate Report",
    description: "Create incident report",
    buttonLabel: "Generate Report",
    path: "/reports",
    icon: ClipboardList,
  },
];
