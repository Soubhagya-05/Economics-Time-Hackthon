import styles from "../Simulation.module.css";

export default function SimulationForm({ fields, values, onChange }) {
  return (
    <div className={styles.formGrid}>
      {Object.values(fields).map((field) =>
        field.type === "slider" ? (
          <div className={styles.formField} key={field.id}>
            <div className={styles.rangeHeader}>
              <label htmlFor={field.id}>{field.label}</label>
              <span className={styles.rangeValue}>{values[field.id]}</span>
            </div>
            <input
              className={styles.rangeInput}
              id={field.id}
              type="range"
              min={field.min}
              max={field.max}
              value={values[field.id]}
              onChange={(event) => onChange(field.id, event.target.value)}
            />
            <div className={styles.rangeScale} aria-hidden="true">
              <span>{field.min}</span>
              <span>{field.max}</span>
            </div>
          </div>
        ) : (
          <div className={styles.formField} key={field.id}>
            <label htmlFor={field.id}>{field.label}</label>
            <select
              id={field.id}
              value={values[field.id]}
              onChange={(event) => onChange(field.id, event.target.value)}
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ),
      )}
    </div>
  );
}
