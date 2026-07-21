import Card from "../../../components/common/Card/Card.jsx";
import StatusBadge from "../../../components/common/StatusBadge/StatusBadge.jsx";
import styles from "./SummaryCard.module.css";

export default function SummaryCard({
  title,
  value,
  status,
  tone,
  progress,
  detail,
  detailLabel,
  detailValue,
  details,
  lastUpdatedLabel,
  lastUpdatedValue,
}) {
  return (
    <Card title={title}>
      <div className={styles.body}>
        {status ? (
          <StatusBadge tone={tone}>{status}</StatusBadge>
        ) : (
          <p className={styles.metric}>{value}</p>
        )}

        {typeof progress === "number" ? (
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label={`${title} progress`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span className={styles.progressBar} style={{ "--progress-value": `${progress}%` }} />
          </div>
        ) : null}

        {lastUpdatedLabel ? (
          <dl className={styles.detailList}>
            <div>
              <dt>{lastUpdatedLabel}</dt>
              <dd>{lastUpdatedValue}</dd>
            </div>
          </dl>
        ) : null}

        {detailLabel ? (
          <dl className={styles.detailList}>
            <div>
              <dt>{detailLabel}</dt>
              <dd>{detailValue}</dd>
            </div>
          </dl>
        ) : null}

        {detail ? <p className={styles.supportingText}>{detail}</p> : null}

        {details?.length ? (
          <div className={styles.inlineDetails}>
            {details.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
