
import { Link, useLocation } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./OrderConfirmation.module.css";

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <section className={`container ${styles.confirmation}`}>
        <div className={styles.emptyState}>
          <h1>Order details unavailable</h1>
          <p>
            We couldn't retrieve your order details. If your payment was
            successful, please contact the bakery with your payment reference.
          </p>
          <Link to="/shop" className={styles.primaryLink}>
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={`container ${styles.confirmation}`}>
      <div className={styles.successHeader}>
        <div className={styles.successIcon} aria-hidden="true">
          ✓
        </div>

        <p className={styles.eyebrow}>Payment successful</p>
        <h1>Thank you for your order!</h1>
        <p>
          Your payment has been received. We've recorded your order and will
          be in touch with the next steps.
        </p>
      </div>

      <div className={styles.orderCard}>
        <div className={styles.reference}>
          <span>Payment reference</span>
          <strong>{order.reference}</strong>
        </div>

        <div className={styles.section}>
          <h2>Order details</h2>

          <div className={styles.orderItems}>
            {order.items.map((item) => (
              <div key={item.cartItemId} className={styles.orderItem}>
                <div className={styles.itemDetails}>
                  <strong>{item.name}</strong>
                  <span>Qty: {item.quantity}</span>

                  {item.selectedOptions?.length > 0 && (
                    <ul className={styles.options}>
                      {item.selectedOptions.map((option) => (
                        <li key={option.id}>
                          {option.label}: {option.choiceLabel}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <span className={styles.itemPrice}>
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Delivery fee</span>
            <span>
              {order.deliveryFee === 0
                ? "Free"
                : formatPrice(order.deliveryFee)}
            </span>
          </div>

          <div className={styles.total}>
            <strong>Total paid</strong>
            <strong>{formatPrice(order.total)}</strong>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Customer details</h2>

          <div className={styles.detailRow}>
            <span>Name</span>
            <strong>{order.customer.name}</strong>
          </div>

          <div className={styles.detailRow}>
            <span>Email</span>
            <strong>{order.customer.email}</strong>
          </div>

          <div className={styles.detailRow}>
            <span>Phone</span>
            <strong>{order.customer.phone}</strong>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Fulfilment</h2>

          <strong className={styles.fulfilmentType}>
            {order.fulfilment.type === "pickup" ? "Pickup" : "Delivery"}
          </strong>

          {order.fulfilment.type === "delivery" ? (
            <div className={styles.fulfilmentDetails}>
              <p>{order.fulfilment.address}</p>
              <p>{order.fulfilment.area}</p>
              <p>{order.fulfilment.zone}</p>
            </div>
          ) : (
            <p className={styles.note}>
              The bakery will contact you to arrange collection.
            </p>
          )}
        </div>
      </div>

      <div className={styles.footer}>
        <p>We appreciate your order. Thank you for choosing Sweet Crumbs.</p>
        <Link to="/shop" className={styles.primaryLink}>
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
