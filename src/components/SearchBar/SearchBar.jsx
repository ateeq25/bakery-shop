import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label htmlFor="shop-search" className={styles.label}>
        Search bakes
      </label>
      <input
        id="shop-search"
        type="search"
        className={styles.input}
        placeholder="Search cakes, pies, cookies…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}