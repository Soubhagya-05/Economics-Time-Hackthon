import styles from "./SectionTitle.module.css";

export default function SectionTitle({ id, title, description }) {
  return (
    <div className={styles.sectionTitle}>
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
