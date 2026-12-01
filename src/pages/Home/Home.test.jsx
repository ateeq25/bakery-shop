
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
  test("renders all homepage sections", () => {
    renderHome();

    expect(
      screen.getByRole("heading", {
        name: /something sweet for every occasion/i,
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
        name: /a little something special for your celebration/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /baked slowly, shared generously/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /how ordering works/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: /loved by our customers/i,
      }),
    ).toBeInTheDocument();
  });

  test("renders the hero content and navigation links", () => {
    renderHome();

    expect(
      screen.getByText(
        /freshly baked cakes, pastries and treats, made with love/i,
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /explore our treats/i }),
    ).toHaveAttribute("href", "/shop");

    expect(
      screen.getByRole("link", { name: /find your perfect cake/i }),
    ).toHaveAttribute("href", "/shop?category=cakes");
  });

  test("renders the about section content and link", () => {
    renderHome();

    expect(
      screen.getByRole("heading", {
        name: /baked slowly, shared generously/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/life's sweetest moments deserve something special/i),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/using quality ingredients and thoughtful attention/i),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /explore the shop/i }),
    ).toHaveAttribute("href", "/shop");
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

    const featuredSection = screen.getByRole("region", {
      name: /featured treats/i,
    });

    const featuredProducts = products.filter((product) => product.featured);

    featuredProducts.forEach((product) => {
      expect(
        within(featuredSection).getByText(product.name),
      ).toBeInTheDocument();
    });

    const nonFeaturedProducts = products.filter(
      (product) => !product.featured,
    );

    nonFeaturedProducts.forEach((product) => {
      expect(
        within(featuredSection).queryByText(product.name),
      ).not.toBeInTheDocument();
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
      screen.getByRole("heading", {
        name: /a little something special for your celebration/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/from birthdays and weddings to thoughtful surprises/i),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /explore celebration cakes/i,
      }),
    ).toHaveAttribute("href", "/shop?category=cakes");
  });

  test("renders the categories section with its expected anchor ID", () => {
    renderHome();

    expect(document.getElementById("categories")).toBeInTheDocument();
  });
});
