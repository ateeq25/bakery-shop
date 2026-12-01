
import { Link } from "react-router-dom";
import Photo from "../../../components/Photo/Photo";
import { siteImages } from "../../../data/images";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <Photo
          id={siteImages.hero}
          alt=""
          sizes="100vw"
          priority
        />
      </div>

      <div className={styles.overlay}></div>

      <div className={`container ${styles.heroContent}`}>
        <h1>Something sweet for every occasion.</h1>

        <p>
          Freshly baked cakes, pastries and treats, made with love
          and ready to make your moments sweeter.
        </p>

        <div className={styles.actions}>
          <Link to="/shop" className={styles.cta}>
            Explore our treats
          </Link>

          <Link to="/shop?category=cakes" className={styles.textLink}>
            Find your perfect cake
          </Link>
        </div>
      </div>
    </section>
  );
}
