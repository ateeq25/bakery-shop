import { Link, NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  // Placeholder. In Milestone 4 this will come from the cart context.
  const cartCount = 0;

  // NavLink lets className be a function that receives { isActive }.
  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        <Link to="/" className={styles.brand}>
          Sweet Crumbs
        </Link>

        <ul className={styles.links}>
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={linkClass}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={linkClass}>
              Cart
              <span
                className={styles.badge}
                aria-label={`${cartCount} items in cart`}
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