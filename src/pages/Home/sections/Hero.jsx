
import { Link } from "react-router-dom";
import { siteImages } from "../../../data/images";
import Photo from "../../../components/Photo/Photo";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Freshly baked, <em>made with love</em>
          </h1>

          <p className={styles.lead}>
            From celebration cakes to everyday favourites, everything at Sweet
            Crumbs is baked to order with quality ingredients.
          </p>

          <div className={styles.actions}>
            <Link to="/shop" className={styles.cta}>
              Shop now
            </Link>

            <a href="#categories" className={styles.textLink}>
              Browse categories <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <Photo
            id={siteImages.hero}
            sizes="(min-width: 800px) 440px, 340px"
            priority
            fallback="🎂"
          />
        </div>
      </div>
    </section>
  );
}
