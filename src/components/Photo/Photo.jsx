import { useState } from "react";
import { unsplashSrc, unsplashSrcSet } from "../../utils/unsplash";
import styles from "./Photo.module.css";

export default function Photo({
  id,
  alt = "",
  sizes = "100vw",
  fallback = "",
  priority = false,
}) {
  // Remember WHICH id failed, so a new id gets a fresh chance to load.
  const [failedId, setFailedId] = useState(null);

  if (!id || failedId === id) {
    return (
      <div
        className={styles.fallback}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
      >
        <span aria-hidden="true">{fallback}</span>
      </div>
    );
  }

  return (
    <img
      className={styles.image}
      src={unsplashSrc(id)}
      srcSet={unsplashSrcSet(id)}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedId(id)}
    />
  );
}