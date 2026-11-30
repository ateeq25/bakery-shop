import { formatPrice } from "./formatPrice";

test("formats whole naira with the ₦ symbol and thousands separators", () => {
  expect(formatPrice(25000)).toBe("₦25,000");
});

test("formats small amounts", () => {
  expect(formatPrice(1500)).toBe("₦1,500");
});

test("formats zero", () => {
  expect(formatPrice(0)).toBe("₦0");
});