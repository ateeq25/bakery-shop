import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";

import Home from "./Home";
import { categories, products } from "../../data/products";

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>,
  );
}

describe("Home page", () => {
  test("renders all four homepage sections", () => {
    renderHome();

    expect(
      screen.getByRole("heading", {
        name: /freshly baked, made with love/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /browse by category/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /featured treats/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /cakes for every celebration/i,
      }),
    ).toBeInTheDocument();
  });

  test("renders the hero content and navigation links", () => {
    renderHome();

    expect(screen.getByText(/handcrafted bakery/i)).toBeInTheDocument();

    expect(
      screen.getByText(/everything at sweet crumbs is baked to order/i),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /shop now/i })).toHaveAttribute(
      "href",
      "/shop",
    );

    expect(
      screen.getByRole("link", { name: /browse categories/i }),
    ).toHaveAttribute("href", "#categories");
  });

  test("renders the bakery perks", () => {
    renderHome();

    expect(screen.getByText("Baked to order")).toBeInTheDocument();
    expect(screen.getByText("Quality ingredients")).toBeInTheDocument();
    expect(screen.getByText("Delivered to your door")).toBeInTheDocument();
  });

  test("renders every category from the product data", () => {
    renderHome();

    const categoriesSection = screen.getByRole("region", {
      name: /browse by category/i,
    });

    categories.forEach((category) => {
      const categoryLink = within(categoriesSection).getByRole("link", {
        name: new RegExp(`^${category.label}$`, "i"),
      });

      expect(categoryLink).toHaveAttribute(
        "href",
        `/shop?category=${category.id}`,
      );
    });
  });

  test("renders featured products and excludes non-featured products", () => {
    renderHome();

    const featuredProducts = products.filter((product) => product.featured);

    featuredProducts.forEach((product) => {
      expect(screen.getByText(product.name)).toBeInTheDocument();
    });

    const nonFeaturedProducts = products.filter((product) => !product.featured);

    nonFeaturedProducts.forEach((product) => {
      expect(screen.queryByText(product.name)).not.toBeInTheDocument();
    });
  });

  test("provides a link to view all products", () => {
    renderHome();

    expect(
      screen.getByRole("link", { name: /view all products/i }),
    ).toHaveAttribute("href", "/shop");
  });

  test("renders the custom orders content and link", () => {
    renderHome();

    expect(
      screen.getByText(/birthdays, weddings or just because/i),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /order a celebration cake/i,
      }),
    ).toHaveAttribute("href", "/shop?category=cakes");
  });

  test("renders the categories section with its expected anchor ID", () => {
    renderHome();

    expect(document.getElementById("categories")).toBeInTheDocument();
  });
});
