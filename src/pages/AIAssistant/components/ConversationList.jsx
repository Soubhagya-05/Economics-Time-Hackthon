import { X } from "lucide-react";
import ConversationItem from "./ConversationItem.jsx";
import styles from "../AIAssistant.module.css";

export default function ConversationList({
  conversations,
  activeConversationId,
  isOpen,
  onClose,
  onSelectConversation,
}) {
  const asideClassName = isOpen
    ? `${styles.conversationAside} ${styles.conversationAsideOpen}`
    : styles.conversationAside;

  return (
    <aside className={asideClassName} aria-label="Recent conversations">
      <div className={styles.panelHeader}>
        <h2>Recent Conversations</h2>
        <button className={styles.drawerClose} type="button" aria-label="Close conversations" onClick={onClose}>
          <X size={18} strokeWidth={2.2} />
        </button>
      </div>
      <ul className={styles.conversationList}>
        {conversations.map((conversation) => (
          <ConversationItem
            key={conversation.id}
            conversation={conversation}
            isActive={conversation.id === activeConversationId}
            onSelect={onSelectConversation}
          />
        ))}
      </ul>
    </aside>
  );
}
