import { Mic, Paperclip, Send } from "lucide-react";
import SuggestionChip from "./SuggestionChip.jsx";
import styles from "../AIAssistant.module.css";

export default function MessageInput({
  disabled,
  message,
  onMessageChange,
  onSubmit,
  suggestions,
}) {
  return (
    <form className={styles.inputSection} aria-label="Message composer" onSubmit={onSubmit}>
      <div className={styles.inputShell}>
        <label className={styles.messageInputLabel}>
          <span className={styles.srOnly}>Ask SafeZone anything</span>
          <textarea
            className={styles.messageInput}
            placeholder="Ask SafeZone Copilot about the current factory situation..."
            rows={3}
            value={message}
            onChange={(event) => onMessageChange(event.target.value)}
            disabled={disabled}
          />
        </label>
        <div className={styles.inputActions} aria-label="Message actions">
          <button className={styles.iconButton} type="button" aria-label="Attach file" disabled>
            <Paperclip size={18} strokeWidth={2.2} />
          </button>
          <button
            className={styles.iconButton}
            type="submit"
            aria-label="Send message"
            disabled={disabled || !message.trim()}
          >
            <Send size={18} strokeWidth={2.2} />
          </button>
          <button className={styles.iconButton} type="button" aria-label="Voice input" disabled>
            <Mic size={18} strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div className={styles.suggestions} aria-label="Suggested questions">
        {suggestions.map((question) => (
          <SuggestionChip key={question} label={question} />
        ))}
      </div>
    </form>
  );
}
