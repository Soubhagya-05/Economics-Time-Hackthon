import Card from "../../common/Card/Card.jsx";
import styles from "./PageContainer.module.css";

export default function PageContainer({ eyebrow, title, description, actions, children }) {
  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h1>{title}</h1>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function FeaturePlaceholder({ sprint = "X" }) {
  return (
    <Card title="Sprint Roadmap">
      <p className={styles.placeholderText}>This feature will be implemented in Sprint {sprint}.</p>
    </Card>
  );
}
