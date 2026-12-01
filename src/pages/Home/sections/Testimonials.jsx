import {
  testimonials,
  testimonialsArePlaceholders,
} from "../../../data/homeContent";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className="container">
        <div className={styles.header}>
          <h2 id="testimonials-heading">Loved by our customers</h2>
          <p>Kind words from people who have celebrated with us.</p>

        </div>

        <ul
          className={styles.list}
          aria-label="Customer testimonials"
          tabIndex={0}
        >
          {testimonials.map((review) => (
            <li key={review.id} className={styles.item}>
              <figure className={styles.card}>
                <span
                  className={styles.stars}
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {"★".repeat(review.rating)}
                </span>

                <blockquote className={styles.quote}>
                  {review.quote}
                </blockquote>

                <figcaption className={styles.author}>
                  <span className={styles.avatar} aria-hidden="true">
                    {review.name[0]}
                  </span>

                  <span>
                    <span className={styles.name}>{review.name}</span>
                    <span className={styles.detail}>{review.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}