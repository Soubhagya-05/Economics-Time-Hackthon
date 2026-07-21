import styles from "../Reports.module.css";

export default function AssessmentCard({ assessment }) {
  return (
    <section className={styles.reportSection} aria-labelledby="assessment-title">
      <h2 id="assessment-title">Final Safety Assessment</h2>
      <article className={styles.assessmentCard}>
        <div>
          <p>Overall Incident Severity</p>
          <strong>{assessment.severity}</strong>
        </div>
        <div>
          <p>Estimated Operational Impact</p>
          <strong>{assessment.impact}</strong>
        </div>
        <div>
          <p>Immediate Action</p>
          <strong>{assessment.action}</strong>
        </div>
      </article>
    </section>
  );
}
