
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCart from "../../hooks/useCart";
import { formatPrice } from "../../utils/formatPrice";
import { deliveryZones } from "../../data/deliveryZones";
import styles from "./Checkout.module.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  fulfilment: "pickup",
  address: "",
  area: "",
  zoneId: "",
};

export default function Checkout() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const selectedZone = deliveryZones.find(
    (zone) => zone.id === form.zoneId,
  );

  const deliveryFee =
    form.fulfilment === "delivery" && selectedZone
      ? selectedZone.fee
      : 0;

  const total = subtotal + deliveryFee;

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setError("");
  }

  function handleFulfilmentChange(value) {
    setForm((currentForm) => ({
      ...currentForm,
      fulfilment: value,
      address: "",
      area: "",
      zoneId: "",
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (
      form.fulfilment === "delivery" &&
      (!form.address.trim() || !form.area.trim() || !form.zoneId)
    ) {
      setError("Please complete your delivery details.");
      return;
    }

    const order = {
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      fulfilment: {
        type: form.fulfilment,
        ...(form.fulfilment === "delivery" && {
          address: form.address.trim(),
          area: form.area.trim(),
          zone: selectedZone.name,
        }),
      },
      items: cart,
      subtotal,
      deliveryFee,
      total,
    };

    navigate("/payment", {
      state: { order },
    });
  }

  if (cart.length === 0) {
    return (
      <section className={`container ${styles.checkout}`}>
        <div className={styles.emptyState}>
          <h1>Your cart is empty</h1>
          <p>Add some products before proceeding to checkout.</p>
          <Link to="/shop">Browse products</Link>
        </div>
      </section>
    );
  }

  return (
    <section className={`container ${styles.checkout}`}>
      <header className={styles.header}>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </header>

      <form onSubmit={handleSubmit} className={styles.layout}>
        <div className={styles.formSections}>
          <section className={styles.section}>
            <h2>Contact information</h2>

            <div className={styles.field}>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>
          </section>

          <section className={styles.section}>
            <h2>How would you like to receive your order?</h2>

            <div className={styles.fulfilmentOptions}>
              <label
                className={
                  form.fulfilment === "pickup"
                    ? styles.selectedOption
                    : styles.option
                }
              >
                <input
                  type="radio"
                  name="fulfilment"
                  value="pickup"
                  checked={form.fulfilment === "pickup"}
                  onChange={() => handleFulfilmentChange("pickup")}
                />
                <span>
                  <strong>Pickup</strong>
                  <small>Collect your order from the bakery.</small>
                </span>
              </label>

              <label
                className={
                  form.fulfilment === "delivery"
                    ? styles.selectedOption
                    : styles.option
                }
              >
                <input
                  type="radio"
                  name="fulfilment"
                  value="delivery"
                  checked={form.fulfilment === "delivery"}
                  onChange={() => handleFulfilmentChange("delivery")}
                />
                <span>
                  <strong>Delivery</strong>
                  <small>Have your order delivered to your address.</small>
                </span>
              </label>
            </div>

            {form.fulfilment === "pickup" && (
              <p className={styles.note}>
                The bakery will contact you to arrange a convenient
                collection time.
              </p>
            )}

            {form.fulfilment === "delivery" && (
              <div className={styles.deliveryFields}>
                <div className={styles.field}>
                  <label htmlFor="address">Delivery address</label>
                  <textarea
                    id="address"
                    name="address"
                    rows="3"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="area">Area or neighbourhood</label>
                  <input
                    id="area"
                    name="area"
                    type="text"
                    value={form.area}
                    onChange={handleChange}
                    placeholder="Enter your area"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="zoneId">Delivery zone</label>
                  <select
                    id="zoneId"
                    name="zoneId"
                    value={form.zoneId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your delivery zone</option>
                    {deliveryZones.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name} — {zone.description} (
                        {formatPrice(zone.fee)})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </section>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </div>

        <aside className={styles.summary}>
          <h2>Order summary</h2>

          <div className={styles.orderItems}>
            {cart.map((item) => (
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
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className={styles.summaryRow}>
            <span>Delivery fee</span>
            <span>
              {form.fulfilment === "pickup"
                ? "Free"
                : selectedZone
                  ? formatPrice(deliveryFee)
                  : "Select a zone"}
            </span>
          </div>

          <div className={styles.total}>
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>

          <button type="submit" className={styles.submitButton}>
            Continue to payment
          </button>

          <Link to="/cart" className={styles.backLink}>
            Back to cart
          </Link>
        </aside>
      </form>
    </section>
  );
}
