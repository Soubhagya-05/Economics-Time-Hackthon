import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout/AppLayout.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import FactoryMap from "./pages/FactoryMap/FactoryMap.jsx";
import AIAssistant from "./pages/AIAssistant/AIAssistant.jsx";
import Simulation from "./pages/Simulation/Simulation.jsx";
import Reports from "./pages/Reports/Reports.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="/map" element={<FactoryMap />} />
        <Route path="/assistant" element={<AIAssistant />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
