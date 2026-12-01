import { filterProducts } from "./filterProducts";

const sample = [
  { id: "a", name: "Chocolate cake", description: "Rich and moist.", category: "cakes" },
  { id: "b", name: "Butter croissant", description: "Flaky layers.", category: "pastries" },
  { id: "c", name: "Meat pie", description: "Spiced beef in pastry.", category: "pastries" },
];

test("returns everything when there is no filter", () => {
  expect(filterProducts(sample)).toHaveLength(3);
});

test("filters by category", () => {
  const result = filterProducts(sample, { category: "pastries" });
  expect(result.map((p) => p.id)).toEqual(["b", "c"]);
});

test("searches names without caring about case or extra spaces", () => {
  const result = filterProducts(sample, { query: "  CROISSANT " });
  expect(result.map((p) => p.id)).toEqual(["b"]);
});

test("searches descriptions too", () => {
  const result = filterProducts(sample, { query: "beef" });
  expect(result.map((p) => p.id)).toEqual(["c"]);
});

test("combines category and search", () => {
  const result = filterProducts(sample, { category: "pastries", query: "pie" });
  expect(result.map((p) => p.id)).toEqual(["c"]);
});

test("returns an empty array when nothing matches", () => {
  expect(filterProducts(sample, { query: "zzz" })).toEqual([]);
});