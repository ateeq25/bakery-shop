import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../../data/products";
import { filterProducts } from "../../utils/filterProducts";
import SearchBar from "../../components/SearchBar/SearchBar";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import styles from "./Shop.module.css";

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");

  // The category comes from the URL. Ignore unknown values like ?category=nonsense.
  const categoryParam = searchParams.get("category");
  const activeCategory = categories.some(
    (category) => category.id === categoryParam
  )
    ? categoryParam
    : "all";

  // Derived state: calculated on every render, never stored.
  const visibleProducts = filterProducts(products, {
    category: activeCategory,
    query,
  });

  function handleCategoryChange(categoryId) {
    setSearchParams(categoryId === "all" ? {} : { category: categoryId });
  }

  function clearFilters() {
    setQuery("");
    setSearchParams({});
  }

  return (
    <div className={styles.shop}>
      <header className={styles.header}>
        <div className={`container ${styles.headerContent}`}>
          <h1>Our Bakes</h1>
          <p>
            Cakes, cupcakes, cookies, pastries and more, all baked to order.
          </p>
        </div>
      </header>

      <section className={styles.browse}>
        <div className="container">
          <div className={styles.toolbar}>
            <SearchBar value={query} onChange={setQuery} />

            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onChange={handleCategoryChange}
            />
          </div>

          <p role="status" className={styles.count}>
            {`Showing ${visibleProducts.length} of ${products.length} bakes`}
          </p>

          {visibleProducts.length > 0 ? (
            <ProductGrid products={visibleProducts} />
          ) : (
            <div className={styles.empty}>
              <h2>No bakes found</h2>
              <p>Try a different search or category.</p>
              <button
                type="button"
                onClick={clearFilters}
                className={styles.clear}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}