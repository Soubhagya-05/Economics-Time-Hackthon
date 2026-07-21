import { Bot } from "lucide-react";
import AssistantStatus from "./AssistantStatus.jsx";
import styles from "../AIAssistant.module.css";

export default function ChatHeader({ assistant }) {
  return (
    <header className={styles.chatHeader}>
      <div className={styles.chatTitle}>
        <span className={styles.assistantIcon} aria-hidden="true">
          <Bot size={20} strokeWidth={2.2} />
        </span>
        <div>
          <h2>{assistant.name}</h2>
          <p>Industrial safety guidance workspace</p>
        </div>
      </div>
      <AssistantStatus status={assistant.state} />
    </header>
  );
}
