import styles from "../AIAssistant.module.css";

export default function AssistantStatus({ status }) {
  return (
    <div className={styles.assistantStatus} aria-label={`Assistant status: ${status}`}>
      <span className={styles.onlineDot} aria-hidden="true" />
      <span>{status}</span>
    </div>
  );
}
