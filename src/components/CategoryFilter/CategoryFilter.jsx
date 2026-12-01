import styles from "./CategoryFilter.module.css";

export default function CategoryFilter({ categories, activeCategory, onChange }) {
  const options = [{ id: "all", label: "All" }, ...categories];

  return (
    <div className={styles.group} role="group" aria-label="Filter by category">
      {options.map((option) => {
        const isActive = option.id === activeCategory;

        return (
          <button
            key={option.id}
            type="button"
            className={isActive ? `${styles.chip} ${styles.active}` : styles.chip}
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}