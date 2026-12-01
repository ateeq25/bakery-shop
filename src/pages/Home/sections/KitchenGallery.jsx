import Photo from "../../../components/Photo/Photo";
import { kitchenPhotos } from "../../../data/homeContent";
import styles from "./KitchenGallery.module.css";

export default function KitchenGallery() {
  return (
    <section aria-labelledby="kitchen-heading">
      <div className={styles.header}>
        <h2 id="kitchen-heading">From our kitchen</h2>
        <p>A peek at what's rising, rolling and cooling today.</p>
      </div>

      <ul className={styles.grid}>
        {kitchenPhotos.map((photo, index) => (
          <li
            key={photo.id}
            className={index === 0 ? `${styles.item} ${styles.featured}` : styles.item}
          >
            <figure className={styles.figure}>
              <Photo
                id={photo.image}
                sizes={index === 0 ? "(min-width: 800px) 50vw, 95vw" : "(min-width: 800px) 25vw, 48vw"}
              />
              <figcaption className={styles.caption}>{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}