import { Link } from "react-router-dom";
import Photo from "../../../components/Photo/Photo";
import { siteImages } from "../../../data/images";
import styles from "./CustomOrders.module.css";

export default function CustomOrders() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.band}`}>
        <div className={styles.bandVisual}>
          <Photo
            id={siteImages.customOrders}
            sizes="(min-width: 800px) 450px, 90vw"
            fallback="🎂"
          />
        </div>

        <div className={styles.bandText}>
          <h2 id="celebration-heading">
            A little something special for your celebration.
          </h2>

          <p>
            From birthdays and weddings to thoughtful surprises, we create cakes
            tailored to your occasion. Choose your flavours, share your ideas,
            and let us take care of the baking.
          </p>

          <Link to="/shop?category=cakes" className={styles.cta}>
            Explore celebration cakes
          </Link>
        </div>
      </div>
    </section>
  );
}
