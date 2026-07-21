import Button from "../../../components/common/Button/Button.jsx";
import Card from "../../../components/common/Card/Card.jsx";
import styles from "./ActionCard.module.css";

export default function ActionCard({ title, description, buttonLabel, icon, onAction }) {
  const ActionIcon = icon;

  return (
    <Card>
      <div className={styles.actionCard}>
        <span className={styles.icon} aria-hidden="true">
          <ActionIcon size={22} strokeWidth={2.1} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <Button onClick={onAction}>{buttonLabel}</Button>
      </div>
    </Card>
  );
}
