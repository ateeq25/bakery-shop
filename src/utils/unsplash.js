const BASE_URL = "https://images.unsplash.com";

export function unsplashSrc(photoId, width = 800) {
  return `${BASE_URL}/${photoId}?auto=format&fit=crop&q=70&w=${width}`;
}

export function unsplashSrcSet(photoId, widths = [400, 800, 1200]) {
  return widths
    .map((width) => `${unsplashSrc(photoId, width)} ${width}w`)
    .join(", ");
}