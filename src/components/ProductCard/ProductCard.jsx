import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./ProductCard.module.css";
import Photo from "../Photo/Photo";

export default function ProductCard({ product }) {
  const hasOptions = Boolean(product.options);

  return (
    <Link to={`/shop/${product.id}`} className={styles.card}>
      <div className={styles.image} aria-hidden="true">
        <Photo
          id={product.image}
          fallback={product.emoji}
          sizes="(min-width: 1100px) 260px, (min-width: 600px) 33vw, 50vw"
        />
      </div>
      <div className={styles.body}>
        <div>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.price}>
            {hasOptions && "From "}
            {formatPrice(product.price)}
          </p>
        </div>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </div>
    </Link>
  );
}
