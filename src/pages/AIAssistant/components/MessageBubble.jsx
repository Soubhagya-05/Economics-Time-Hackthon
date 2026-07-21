import { Bot, UserRound } from "lucide-react";
import styles from "../AIAssistant.module.css";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const Icon = isUser ? UserRound : Bot;
  const messageClassName = isUser ? `${styles.message} ${styles.messageUser}` : styles.message;

  return (
    <article className={messageClassName} aria-label={`${message.author} message`}>
      <span className={styles.messageAvatar} aria-hidden="true">
        <Icon size={18} strokeWidth={2.2} />
      </span>
      <div className={styles.messageCard}>
        <p className={styles.messageAuthor}>{message.author}</p>
        <p className={styles.messageText}>{message.text}</p>

        {message.metrics ? (
          <div className={styles.metricGrid} aria-label="Safety readings">
            {message.metrics.map((metric) => (
              <div className={styles.metric} key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>
        ) : null}

        {message.recommendation ? (
          <section className={styles.recommendation} aria-label={message.recommendation.title}>
            <h3>{message.recommendation.title}</h3>
            {message.recommendation.details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </section>
        ) : null}
      </div>
    </article>
  );
}
