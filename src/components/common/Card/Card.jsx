import styles from "./Card.module.css";

export default function Card({ eyebrow, title, value, action, children, footer }) {
  return (
    <article className={styles.card}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      {title || action ? (
        <div className={styles.header}>
          {title ? <h2>{title}</h2> : null}
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
      ) : null}
      {value ? <p className={styles.value}>{value}</p> : null}
      {children ? <div className={styles.content}>{children}</div> : null}
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </article>
  );
}
