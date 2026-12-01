import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";
import { categories } from "../../data/products";

function renderFooter() {
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );
}

test("shows the brand and a short description", () => {
  renderFooter();
  const footer = screen.getByRole("contentinfo");

  expect(within(footer).getByRole("link", { name: "Sweet Crumbs" })).toHaveAttribute("href", "/");
  expect(within(footer).getByText(/made to order/i)).toBeInTheDocument();
});

test("links to the main pages", () => {
  renderFooter();
  const nav = screen.getByRole("navigation", { name: "Explore" });

  expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  expect(within(nav).getByRole("link", { name: "Shop all" })).toHaveAttribute("href", "/shop");
  expect(within(nav).getByRole("link", { name: "Your cart" })).toHaveAttribute("href", "/cart");
});

test("links to every product category", () => {
  renderFooter();
  const nav = screen.getByRole("navigation", { name: "Categories" });

  categories.forEach((category) => {
    expect(within(nav).getByRole("link", { name: category.label })).toHaveAttribute(
      "href",
      `/shop?category=${category.id}`
    );
  });
});

test("shows contact details as working links", () => {
  renderFooter();

  expect(screen.getByRole("link", { name: /800 000 0000/ })).toHaveAttribute(
    "href",
    expect.stringMatching(/^tel:/)
  );
  expect(screen.getByRole("link", { name: /@sweetcrumbs/ })).toHaveAttribute(
    "href",
    expect.stringMatching(/^mailto:/)
  );
});

test("opens each social profile safely in a new tab", () => {
  renderFooter();

  ["Instagram", "TikTok", "X"].forEach((label) => {
    const link = screen.getByRole("link", { name: `${label} (opens in a new tab)` });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});

test("shows the current year in the copyright line", () => {
  renderFooter();
  const year = new Date().getFullYear();
  expect(screen.getByText(`© ${year} Sweet Crumbs Bakery. All rights reserved.`)).toBeInTheDocument();
});