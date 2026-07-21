import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer/PageContainer.jsx";
import {
  dashboardHeader,
  dashboardSections,
  dashboardSummary,
  quickActions,
  recommendation,
} from "../../data/dashboardData.js";
import { useSimulation } from "../../hooks/useSimulation.js";
import ActionCard from "./components/ActionCard.jsx";
import AlertTable from "./components/AlertTable.jsx";
import RecommendationCard from "./components/RecommendationCard.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import styles from "./Dashboard.module.css";

const factoryStatusTone = {
  Safe: "success",
  Warning: "warning",
  Critical: "danger",
};

function getRiskLevel(riskScore) {
  if (riskScore > 60) return "High";
  if (riskScore >= 30) return "Medium";
  return "Low";
}

function getRecommendationContent(riskScore) {
  if (riskScore > 60) return "Immediate attention required.";
  if (riskScore >= 30) return "Continue monitoring affected areas.";
  return "Factory conditions are stable.";
}

export default function Dashboard() {
  const navigate = useNavigate();
  const simulation = useSimulation();
  const currentTime = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()),
    [],
  );

  const alertSeverityCounts = simulation.alerts.reduce((counts, alert) => {
    counts[alert.severity] = (counts[alert.severity] ?? 0) + 1;
    return counts;
  }, {});

  const riskLevel = getRiskLevel(simulation.riskScore);
  const dynamicRecommendation = {
    ...recommendation,
    title: "Safety Recommendation",
    content: getRecommendationContent(simulation.riskScore),
  };

  return (
    <PageContainer
      title={dashboardHeader.title}
      description={dashboardHeader.description}
    >
      <div className={styles.summaryGrid}>
        <SummaryCard
          {...dashboardSummary.factoryStatus}
          status={simulation.factoryStatus}
          tone={factoryStatusTone[simulation.factoryStatus] ?? "neutral"}
          lastUpdatedValue={currentTime}
        />
        <SummaryCard
          {...dashboardSummary.riskScore}
          value={`${simulation.riskScore}%`}
          progress={simulation.riskScore}
          detailValue={riskLevel}
        />
        <SummaryCard
          {...dashboardSummary.workersOnline}
          value={String(simulation.workersPresent)}
          detail={`${simulation.workersPresent} workers present`}
        />
        <SummaryCard
          {...dashboardSummary.activeAlerts}
          value={String(simulation.alerts.length)}
          details={Object.entries(alertSeverityCounts).map(([severity, count]) => `${count} ${severity}`)}
        />
      </div>

      <section className={styles.section} aria-labelledby="recent-alerts-title">
        <SectionTitle id="recent-alerts-title" title={dashboardSections.recentAlerts} />
        <AlertTable alerts={simulation.alerts} />
      </section>

      <section className={styles.section} aria-labelledby="recommendation-title">
        <SectionTitle id="recommendation-title" title={dashboardSections.recommendation} />
        <RecommendationCard
          recommendation={dynamicRecommendation}
          onAction={() => navigate(recommendation.actionPath)}
        />
      </section>

      <section className={styles.section} aria-labelledby="quick-actions-title">
        <SectionTitle id="quick-actions-title" title={dashboardSections.quickActions} />
        <div className={styles.actionGrid}>
          {quickActions.map((action) => (
            <ActionCard
              key={action.path}
              {...action}
              onAction={() => navigate(action.path)}
            />
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
