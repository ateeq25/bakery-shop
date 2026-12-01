import { Link } from "react-router-dom";
import Photo from "../../../components/Photo/Photo";
import { products } from "../../../data/products";
import { siteImages } from "../../../data/images";
import styles from "./About.module.css";

export default function About() {
  const stats = [
    { value: products.length, label: "bakes to explore" },
    { value: "100%", label: "baked to order" },
    { value: "2 days", label: "minimum notice" },
  ];

  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <div className={`container ${styles.about}`}>
        <div className={styles.photos}>
          <div className={styles.photoMain}>
            <Photo
              id={siteImages.aboutMain}
              alt="A selection of freshly baked cakes and pastries"
              sizes="(min-width: 800px) 45vw, 90vw"
            />
          </div>

          <div className={styles.photoSmall}>
            <Photo
              id={siteImages.aboutSmall}
              alt="A baker carefully decorating a cake"
              sizes="(min-width: 800px) 22vw, 45vw"
            />
          </div>
        </div>

        <div className={styles.text}>
          <p className={styles.eyebrow}>A little about us</p>

          <h2 id="about-heading">Baked slowly, shared generously</h2>

          <p>
            At Sweet Crumbs, we believe life's sweetest moments deserve
            something special. What started with a love for good baking has
            grown into a place for cakes, pastries and treats made to bring
            people together.
          </p>

          <p>
            Every order is prepared with care, using quality ingredients and
            thoughtful attention to detail. Whether it's a celebration cake
            or a box of your favourite pastries, we want every bite to feel
            worth sharing.
          </p>


          <Link to="/shop" className={styles.link}>
            Explore the shop <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}