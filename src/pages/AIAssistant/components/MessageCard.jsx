import styles from "../AIAssistant.module.css";

const severityClassName = {
  Critical: styles.severityCritical,
  Info: styles.severityInfo,
  Success: styles.severitySuccess,
  Warning: styles.severityWarning,
};

export default function MessageCard({ message }) {
  const badgeClassName = severityClassName[message.severity] ?? severityClassName.Info;
  const isUserMessage = message.role === "user";
  const className = isUserMessage
    ? `${styles.safetyMessage} ${styles.userMessage}`
    : styles.safetyMessage;

  return (
    <article className={className}>
      <header className={styles.safetyMessageHeader}>
        <time>{message.time ?? "Now"}</time>
        {message.severity ? (
          <span className={`${styles.severityBadge} ${badgeClassName}`}>
            {message.severity}
          </span>
        ) : null}
      </header>
      <div className={styles.safetyMessageBody}>
        <h3>{message.title ?? (isUserMessage ? "Supervisor" : "SafeZone Copilot")}</h3>
        <p>{message.message}</p>
      </div>
      {message.recommendation ? (
        <section className={styles.safetyRecommendation} aria-label="Recommendation">
          <h4>Recommendation</h4>
          <p>{message.recommendation}</p>
        </section>
      ) : null}
    </article>
  );
}
