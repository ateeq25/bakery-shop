import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const hasOptions = Boolean(product.options);

  return (
    <Link to={`/shop/${product.id}`} className={styles.card}>
      <div className={styles.image} aria-hidden="true">
        {product.emoji}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>
          {hasOptions && "From "}
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}