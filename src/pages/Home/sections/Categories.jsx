import { Link } from "react-router-dom";
import { categories } from "../../../data/products";
import Photo from "../../../components/Photo/Photo";
import styles from "./Categories.module.css";

export default function Categories() {
  return (
    <section
      id="categories"
      className={styles.section}
      aria-labelledby="categories-heading"
    >
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 id="categories-heading">Browse by category</h2>
          <p>Find the perfect bake for any occasion.</p>
        </div>

        <ul className={styles.categories}>
          {categories.map((category, index) => (
            <li
              key={category.id}
              className={`${styles.categoryItem} ${styles[`category${index + 1}`] || ""}`}
            >
              <Link
                to={`/shop?category=${category.id}`}
                className={styles.categoryLink}
              >
                <Photo
                  id={category.image}
                  sizes="(min-width: 800px) 400px, 80vw"
                  fallback={category.emoji}
                />

                <span className={styles.overlay} aria-hidden="true" />

                <span className={styles.categoryLabel}>
                  {category.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}