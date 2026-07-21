import styles from "../FactoryMap.module.css";

export default function FilterDropdown({ value, options, onChange }) {
  return (
    <div className={styles.controlField}>
      <label htmlFor="factory-status-filter">Status</label>
      <select
        id="factory-status-filter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
