import { Sparkles } from "lucide-react";
import Button from "../../../components/common/Button/Button.jsx";
import Card from "../../../components/common/Card/Card.jsx";
import styles from "./RecommendationCard.module.css";

export default function RecommendationCard({ recommendation, onAction }) {
  return (
    <Card>
      <div className={styles.recommendation}>
        <span className={styles.icon} aria-hidden="true">
          <Sparkles size={22} strokeWidth={2.1} />
        </span>
        <div className={styles.content}>
          <h3>{recommendation.title}</h3>
          <p>{recommendation.content}</p>
        </div>
        <Button onClick={onAction}>{recommendation.actionLabel}</Button>
      </div>
    </Card>
  );
}
