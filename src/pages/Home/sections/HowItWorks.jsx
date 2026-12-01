import { Link } from "react-router-dom";
import { orderSteps } from "../../../data/homeContent";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  return (
    <section className={styles.section} aria-labelledby="how-heading">
      <div className="container">
        <div className={styles.header}>
          <h2 id="how-heading">How ordering works</h2>
          <p>From craving to doorstep in three simple steps.</p>
        </div>

        <ol className={styles.steps}>
          {orderSteps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.action}>
          <Link to="/shop" className={styles.cta}>
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}