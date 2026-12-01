import { unsplashSrc, unsplashSrcSet } from "./unsplash";

test("builds a sized Unsplash URL", () => {
  expect(unsplashSrc("photo-1-abc", 600)).toBe(
    "https://images.unsplash.com/photo-1-abc?auto=format&fit=crop&q=70&w=600"
  );
});

test("builds a srcset with one entry per width", () => {
  const srcSet = unsplashSrcSet("photo-1-abc", [400, 800]);
  expect(srcSet).toContain("w=400 400w");
  expect(srcSet).toContain("w=800 800w");
});