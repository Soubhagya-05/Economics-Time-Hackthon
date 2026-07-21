import styles from "../FactoryMap.module.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.controlField}>
      <label htmlFor="factory-zone-search">Search zone</label>
      <input
        id="factory-zone-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by zone name"
      />
    </div>
  );
}
