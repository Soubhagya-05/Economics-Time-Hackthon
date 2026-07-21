import styles from "./StatusBadge.module.css";

const toneClassNames = {
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
  neutral: styles.neutral,
};

export default function StatusBadge({ children, tone = "neutral" }) {
  return (
    <span className={`${styles.badge} ${toneClassNames[tone] ?? styles.neutral}`}>
      {children}
    </span>
  );
}
