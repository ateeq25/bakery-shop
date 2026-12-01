import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import useCart from "../../hooks/useCart";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label="Main">
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          Sweet Crumbs
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul
          id="primary-navigation"
          className={`${styles.links} ${menuOpen ? styles.open : ""}`}
        >
          <li>
            <NavLink to="/" end className={linkClass} onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={linkClass} onClick={closeMenu}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={linkClass} onClick={closeMenu}>
              Cart
              <span
                className={styles.badge}
                aria-label={`${cartCount} ${cartCount === 1 ? "item" : "items"} in cart`}
              >
                {cartCount}
              </span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
