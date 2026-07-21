import { Menu, ShieldCheck, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { navigationItems } from "../../../utils/navigation.js";
import styles from "./Sidebar.module.css";

export default function Sidebar({ isOpen = false, onClose }) {
  return (
    <aside
      className={isOpen ? `${styles.sidebar} ${styles.open}` : styles.sidebar}
      aria-label="Primary navigation"
    >
      <div className={styles.mobileHeader}>
        <Menu size={18} strokeWidth={2.2} aria-hidden="true" />
        <span>Navigation</span>
        <button className={styles.closeButton} type="button" aria-label="Close navigation" onClick={onClose}>
          <X size={18} strokeWidth={2.2} />
        </button>
      </div>

      <NavLink to="/" className={styles.brand} aria-label="SafeZone home" onClick={onClose}>
        <span className={styles.brandMark}>
          <ShieldCheck size={22} strokeWidth={2.2} />
        </span>
        <span>
          <strong>SafeZone</strong>
          <small>Predict. Prevent. Protect.</small>
        </span>
      </NavLink>

      <nav className={styles.nav}>
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                isActive ? `${styles.navItem} ${styles.active}` : styles.navItem
              }
            >
              <Icon size={18} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
