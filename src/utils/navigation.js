import { BarChart3, Bot, ClipboardList, Map, Siren } from "lucide-react";

export const navigationItems = [
  { label: "Dashboard", path: "/", icon: BarChart3 },
  { label: "Factory Map", path: "/map", icon: Map },
  { label: "AI Assistant", path: "/assistant", icon: Bot },
  { label: "Simulation", path: "/simulation", icon: Siren },
  { label: "Reports", path: "/reports", icon: ClipboardList },
];

export function getPageTitle(pathname) {
  return navigationItems.find((item) => item.path === pathname)?.label ?? "Dashboard";
}
