import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";
import { categories, products } from "../../data/products";

function renderHome() {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
}

test("shows the bakery introduction", () => {
  renderHome();
  expect(
    screen.getByRole("heading", { level: 1, name: /freshly baked/i })
  ).toBeInTheDocument();
});

test("has a call-to-action link to the shop", () => {
  renderHome();
  expect(screen.getByRole("link", { name: "Shop now" })).toHaveAttribute(
    "href",
    "/shop"
  );
});

test("shows a link for every category", () => {
  renderHome();
  categories.forEach((category) => {
    expect(screen.getByRole("link", { name: category.label })).toHaveAttribute(
      "href",
      `/shop?category=${category.id}`
    );
  });
});

test("shows featured products and hides the rest", () => {
  renderHome();

  const featured = products.filter((product) => product.featured);
  const others = products.filter((product) => !product.featured);

  featured.forEach((product) => {
    expect(
      screen.getByRole("heading", { name: product.name })
    ).toBeInTheDocument();
  });
  others.forEach((product) => {
    expect(
      screen.queryByRole("heading", { name: product.name })
    ).not.toBeInTheDocument();
  });
});