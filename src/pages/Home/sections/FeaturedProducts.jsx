import { Link } from "react-router-dom";
import { products } from "../../../data/products";
import ProductGrid from "../../../components/ProductGrid/ProductGrid";
import styles from "./FeaturedProducts.module.css";

const featuredProducts = products.filter((product) => product.featured);

export default function FeaturedProducts() {
  return (
    <section className={styles.section} aria-labelledby="featured-heading">
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 id="featured-heading">Featured treats</h2>
          <p>Our most-loved bakes, ready to order.</p>
        </div>

        <ProductGrid products={featuredProducts} />

        <div className={styles.sectionAction}>
          <Link to="/shop" className={styles.outlineButton}>
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
}