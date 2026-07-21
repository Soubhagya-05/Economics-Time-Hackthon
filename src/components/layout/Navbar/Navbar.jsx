import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { getPageTitle } from "../../../utils/navigation.js";
import styles from "./Navbar.module.css";

const dateFormatter = new Intl.DateTimeFormat("en", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default function Navbar({ onMenuClick }) {
  const location = useLocation();
  const title = getPageTitle(location.pathname);
  const currentDate = dateFormatter.format(new Date());

  return (
    <header className={styles.navbar}>
      <div className={styles.titleGroup}>
        <button className={styles.menuButton} type="button" aria-label="Open navigation" onClick={onMenuClick}>
          <Menu size={20} strokeWidth={2.2} />
        </button>
        <div>
          <p className={styles.kicker}>SafeZone</p>
          <h1>{title}</h1>
        </div>
      </div>

      <div className={styles.actions}>
        <time className={styles.date} dateTime={new Date().toISOString()}>
          {currentDate}
        </time>
        <button className={styles.iconButton} type="button" aria-label="Notifications">
          <Bell size={18} strokeWidth={2} />
        </button>
        <div className={styles.account} aria-label="Signed in account">
          <span>SB</span>
        </div>
      </div>
    </header>
  );
}
