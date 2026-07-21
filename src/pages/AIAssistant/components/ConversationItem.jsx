import styles from "../AIAssistant.module.css";

export default function ConversationItem({ conversation, isActive, onSelect }) {
  const className = isActive
    ? `${styles.conversationItem} ${styles.conversationItemActive}`
    : styles.conversationItem;

  return (
    <li>
      <button
        className={className}
        type="button"
        aria-current={isActive ? "true" : undefined}
        onClick={() => onSelect(conversation.id)}
      >
        <span className={styles.conversationTitle}>{conversation.title}</span>
        <span className={styles.conversationMeta}>{conversation.meta}</span>
      </button>
    </li>
  );
}
