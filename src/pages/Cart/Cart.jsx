import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import Photo from "../../components/Photo/Photo";
import styles from "./Cart.module.css";

export default function Cart() {
  const { cart, dispatch } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  function updateQuantity(cartItemId, quantity) {
    const validQuantity = Math.max(1, Number(quantity) || 1);

    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        cartItemId,
        quantity: validQuantity,
      },
    });
  }

  function removeItem(cartItemId) {
    dispatch({
      type: "REMOVE_ITEM",
      payload: { cartItemId },
    });
  }

  if (cart.length === 0) {
    return (
      <section className={`container ${styles.cart}`}>
        <div className={styles.emptyState}>
          <h1>Your cart is empty</h1>
          <p>
            You haven't added anything to your cart yet. Explore our selection
            of freshly baked treats.
          </p>
          <Link to="/shop" className={styles.shopButton}>
            Browse products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={`container ${styles.cart}`}>
      <div className={styles.header}>
        <h1>Your Cart</h1>
        <p>
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </p>
      </div>

      <div className={styles.layout}>
        <div className={styles.items}>
          {cart.map((item) => (
            <article key={item.cartItemId} className={styles.item}>
              <div className={styles.image}>
                <Photo id={item.image} fallback={item.emoji} alt={item.name} />
              </div>

              <div className={styles.itemDetails}>
                <div className={styles.itemHeader}>
                  <h2>{item.name}</h2>
                  <p className={styles.itemPrice}>
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                {item.selectedOptions?.length > 0 && (
                  <ul className={styles.options}>
                    {item.selectedOptions.map((option) => (
                      <li key={option.id}>
                        {option.label}: {option.choiceLabel}
                      </li>
                    ))}
                  </ul>
                )}

                <div className={styles.itemActions}>
                  <div className={styles.quantityControl}>
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      disabled={item.quantity <= 1}
                      onClick={() =>
                        updateQuantity(item.cartItemId, item.quantity - 1)
                      }
                    >
                      −
                    </button>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      aria-label={`Quantity of ${item.name}`}
                      value={item.quantity}
                      onChange={(event) =>
                        updateQuantity(item.cartItemId, event.target.value)
                      }
                    />

                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() =>
                        updateQuantity(item.cartItemId, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => removeItem(item.cartItemId)}
                  >
                    Remove
                  </button>
                </div>

                <p className={styles.unitPrice}>
                  {formatPrice(item.price)} each
                </p>
              </div>
            </article>
          ))}
        </div>

        <aside className={styles.summary}>
          <h2>Order Summary</h2>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <p className={styles.shippingNote}>
            Delivery fees will be calculated at checkout.
          </p>

          <div className={styles.summaryTotal}>
            <span>Total</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>

          <Link to="/checkout" className={styles.checkoutButton}>
            Proceed to checkout
          </Link>

          <Link to="/shop" className={styles.continueShopping}>
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
