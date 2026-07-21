import { useMemo, useState } from "react";
import PageContainer from "../../components/layout/PageContainer/PageContainer.jsx";
import { factoryStatusOptions } from "../../data/factoryData.js";
import { useSimulation } from "../../hooks/useSimulation.js";
import FilterDropdown from "./components/FilterDropdown.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ZoneCard from "./components/ZoneCard.jsx";
import ZoneDetailPanel from "./components/ZoneDetailPanel.jsx";
import styles from "./FactoryMap.module.css";

function getZoneId(zoneName) {
  return zoneName.toLowerCase().replace(/\s+/g, "-");
}

function getRiskStatus(riskScore, factoryStatus) {
  if (factoryStatus === "Offline") return "offline";
  if (factoryStatus === "Critical" || riskScore > 60) return "critical";
  if (factoryStatus === "Warning" || riskScore >= 30) return "warning";
  return "safe";
}

function getRiskLabel(riskScore) {
  if (riskScore > 80) return "Critical";
  if (riskScore > 60) return "High";
  if (riskScore >= 30) return "Medium";
  return "Low";
}

function getSafetySummary(riskScore) {
  if (riskScore > 80) return "Evacuate personnel immediately.";
  if (riskScore > 60) return "Immediate inspection recommended.";
  if (riskScore >= 30) return "Monitor this area closely.";
  return "Zone operating normally.";
}

export default function FactoryMap() {
  const simulation = useSimulation();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const zones = useMemo(() => {
    const status = getRiskStatus(simulation.riskScore, simulation.factoryStatus);
    const safetyScore = Math.max(0, 100 - simulation.riskScore);
    const activityHistory = [...simulation.timeline].reverse();
    const zoneName = simulation.selectedZone;

    return [
      {
        id: getZoneId(zoneName),
        name: zoneName,
        status,
        icon: "factory",
        risk: getRiskLabel(simulation.riskScore),
        gas: simulation.sensorValues.gas,
        temperature: simulation.sensorValues.temperature,
        pressure: simulation.sensorValues.pressure,
        humidity: simulation.sensorValues.humidity,
        workers: simulation.workersPresent,
        maintenanceStatus: simulation.factoryStatus,
        machineStatus: simulation.simulationStatus,
        safetyScore,
        activityHistory,
        aiSummary: getSafetySummary(simulation.riskScore),
      },
    ];
  }, [
    simulation.factoryStatus,
    simulation.riskScore,
    simulation.selectedZone,
    simulation.sensorValues.gas,
    simulation.sensorValues.humidity,
    simulation.sensorValues.pressure,
    simulation.sensorValues.temperature,
    simulation.simulationStatus,
    simulation.timeline,
    simulation.workersPresent,
  ]);

  const filteredZones = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return zones.filter((zone) => {
      const matchesSearch = zone.name.toLowerCase().includes(normalizedSearch);
      const matchesStatus = statusFilter === "all" || zone.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter, zones]);

  const selectedZone = zones[0];

  return (
    <PageContainer
      title="Factory Map"
      description="Monitor live safety conditions across every operational zone."
    >
      <div className={styles.factoryMapLayout}>
        <main className={styles.factoryLayout} aria-labelledby="factory-layout-title">
          <div className={styles.layoutHeader}>
            <div>
              <h2 id="factory-layout-title">Factory Layout</h2>
              <p>{filteredZones.length} operational zones shown</p>
            </div>
            <div className={styles.controls} role="search">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <FilterDropdown
                value={statusFilter}
                options={factoryStatusOptions}
                onChange={setStatusFilter}
              />
            </div>
          </div>

          {filteredZones.length > 0 ? (
            <div className={styles.zoneGrid} aria-label="Factory zones">
              {filteredZones.map((zone) => (
                <ZoneCard
                  key={zone.id}
                  zone={zone}
                  isSelected={zone.id === selectedZone.id}
                  onSelect={() => simulation.updateConfiguration("factory-zone", zone.name)}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState} role="status">
              No zones match the current search and filter.
            </div>
          )}
        </main>

        <ZoneDetailPanel zone={selectedZone} />
      </div>
    </PageContainer>
  );
}
