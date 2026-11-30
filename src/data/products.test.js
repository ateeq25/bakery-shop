import { products, categories } from "./products";

test("every product has a unique id", () => {
  const ids = products.map((product) => product.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test("every product belongs to a real category", () => {
  const categoryIds = categories.map((category) => category.id);
  products.forEach((product) => {
    expect(categoryIds).toContain(product.category);
  });
});

test("every price is a positive whole number", () => {
  products.forEach((product) => {
    expect(Number.isInteger(product.price)).toBe(true);
    expect(product.price).toBeGreaterThan(0);
  });
});