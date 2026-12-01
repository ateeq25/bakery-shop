import { Link } from "react-router-dom";
import { categories } from "../../data/products";
import { InstagramIcon, TikTokIcon, XIcon } from "./SocialIcons";
import styles from "./Footer.module.css";

const exploreLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop all" },
  { to: "/cart", label: "Your cart" },
];

// Placeholders: replace with your real social profiles.
const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/", Icon: InstagramIcon },
  { label: "TikTok", href: "https://www.tiktok.com/", Icon: TikTokIcon },
  { label: "X", href: "https://x.com/", Icon: XIcon },
];

// Placeholders: replace with your real details.
const contact = {
  address: "12 Example Street, Your City, Nigeria",
  phone: "+234 800 000 0000",
  email: "hello@sweetcrumbs.example",
  hours: "Mon to Sat, 8am to 6pm",
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <Link to="/" className={styles.brand}>
            Sweet Crumbs
          </Link>
          <p className={styles.tagline}>
            Freshly baked cakes, pastries and treats, made to order and
            delivered to your door.
          </p>
          <ul className={styles.social} aria-label="Social media">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className={styles.socialLink}
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className={styles.heading}>
            Explore
          </h2>
          <ul className={styles.list}>
            {exploreLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-categories">
          <h2 id="footer-categories" className={styles.heading}>
            Categories
          </h2>
          <ul className={styles.list}>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/shop?category=${category.id}`}>
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <address className={styles.contact}>
            <span>{contact.address}</span>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>{contact.hours}</span>
          </address>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>{`© ${year} Sweet Crumbs Bakery. All rights reserved.`}</p>
        </div>
      </div>
    </footer>
  );
}