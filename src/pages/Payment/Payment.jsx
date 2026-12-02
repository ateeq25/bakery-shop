
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useCart from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import { processPayment } from "../../services/paymentService";
import styles from "./Payment.module.css";

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { dispatch } = useCart();

  const order = location.state?.order;

  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handlePayment() {
    if (!order || paymentStatus === "processing") return;

    setPaymentStatus("processing");
    setError("");

    try {
      const result = await processPayment(order);

      if (result.status !== "success") {
        throw new Error("Payment could not be completed.");
      }

      dispatch({ type: "CLEAR_CART" });

      navigate("/order-confirmation", {
        state: {
          order: {
            ...order,
            reference: result.reference,
          },
        },
      });
    } catch (paymentError) {
      setPaymentStatus("failed");
      setError(
        paymentError.message || "Something went wrong. Please try again.",
      );
    }
  }

  if (!order) {
    return (
      <section className={`container ${styles.payment}`}>
        <div className={styles.emptyState}>
          <h1>Order information unavailable</h1>
          <p>
            We couldn't retrieve your checkout details.
            Please return to your cart and try again.
          </p>
          <Link to="/cart">Return to cart</Link>
        </div>
      </section>
    );
  }

  return (
    <section className={`container ${styles.payment}`}>
      <header className={styles.header}>
        <h1>Complete your payment</h1>
        <p>Review your order before proceeding.</p>
      </header>

      <div className={styles.layout}>
        <div className={styles.details}>
          <section className={styles.section}>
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
          </section>

          <section className={styles.section}>
            <h2>Fulfilment method</h2>

            <p className={styles.fulfilment}>
              {order.fulfilment.type === "pickup"
                ? "Pickup"
                : "Delivery"}
            </p>

            {order.fulfilment.type === "delivery" && (
              <div className={styles.address}>
                <p>{order.fulfilment.address}</p>
                <p>{order.fulfilment.area}</p>
                <p>{order.fulfilment.zone}</p>
              </div>
            )}

            {order.fulfilment.type === "pickup" && (
              <p className={styles.note}>
                The bakery will contact you to arrange collection.
              </p>
            )}
          </section>
        </div>

        <aside className={styles.summary}>
          <h2>Order summary</h2>

          <div className={styles.orderItems}>
            {order.items.map((item) => (
              <div key={item.cartItemId} className={styles.orderItem}>
                <div>
                  <strong>{item.name}</strong>
                  <small>Qty: {item.quantity}</small>
                </div>
                <span>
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
            <span>Total to pay</span>
            <strong>{formatPrice(order.total)}</strong>
          </div>

          <div className={styles.paymentProvider}>
            <span>Secure payment powered by</span>
            <strong>Paystack</strong>
          </div>

          {paymentStatus === "processing" && (
            <p className={styles.processing} role="status">
              Processing your payment...
            </p>
          )}

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button
            type="button"
            className={styles.payButton}
            onClick={handlePayment}
            disabled={paymentStatus === "processing"}
          >
            {paymentStatus === "processing"
              ? "Processing..."
              : paymentStatus === "failed"
                ? "Try payment again"
                : `Pay ${formatPrice(order.total)}`}
          </button>

          <Link to="/checkout" state={{ order }} className={styles.backLink}>
            Back to checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}
