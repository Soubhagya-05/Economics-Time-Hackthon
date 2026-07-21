import styles from "../Reports.module.css";

export default function RecommendationCard({ recommendation }) {
  return (
    <section className={styles.reportSection} aria-labelledby="recommendations-title">
      <h2 id="recommendations-title">AI Recommendations</h2>
      <article className={styles.recommendationCard}>
        <p>{recommendation}</p>
      </article>
    </section>
  );
}
