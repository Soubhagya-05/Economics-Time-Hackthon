import styles from "../AIAssistant.module.css";

export default function SuggestionChip({ label }) {
  return (
    <button className={styles.suggestionChip} type="button" onClick={() => {}}>
      {label}
    </button>
  );
}
