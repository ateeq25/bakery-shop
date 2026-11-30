import { Link } from "react-router-dom";
import { categories, products } from "../../data/products";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import styles from "./Home.module.css";

const featuredProducts = products.filter((product) => product.featured);

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <h1>Freshly baked, made with love</h1>
        <p>
          From celebration cakes to everyday favourites, everything at Sweet
          Crumbs is baked to order with quality ingredients.
        </p>
        <Link to="/shop" className={styles.cta}>
          Shop now
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="categories-heading">
        <h2 id="categories-heading">Browse by category</h2>
        <ul className={styles.categories}>
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                to={`/shop?category=${category.id}`}
                className={styles.categoryLink}
              >
                <span className={styles.categoryEmoji} aria-hidden="true">
                  {category.emoji}
                </span>
                {category.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured treats</h2>
        <ProductGrid products={featuredProducts} />
      </section>
    </>
  );
}