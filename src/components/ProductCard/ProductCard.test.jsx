import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProductCard from "./ProductCard";

const simpleProduct = {
  id: "meat-pie",
  name: "Meat pie",
  price: 1500,
  emoji: "🥧",
};

const customisableProduct = {
  id: "chocolate-cake",
  name: "Chocolate cake",
  price: 25000,
  emoji: "🎂",
  options: [{ id: "size", label: "Size", choices: [] }],
};

function renderCard(product) {
  render(
    <MemoryRouter>
      <ProductCard product={product} />
    </MemoryRouter>
  );
}

test("shows the product name and formatted price", () => {
  renderCard(simpleProduct);
  expect(screen.getByRole("heading", { name: "Meat pie" })).toBeInTheDocument();
  expect(screen.getByText("₦1,500")).toBeInTheDocument();
});

test("links to the product's details page", () => {
  renderCard(simpleProduct);
  expect(screen.getByRole("link")).toHaveAttribute("href", "/shop/meat-pie");
});

test("shows 'From' when the product has customisation options", () => {
  renderCard(customisableProduct);
  expect(screen.getByText("From ₦25,000")).toBeInTheDocument();
});

test("does not show 'From' for products without options", () => {
  renderCard(simpleProduct);
  expect(screen.queryByText(/from/i)).not.toBeInTheDocument();
});

test("renders the product photo when it has an image id", () => {
  const { container } = render(
    <MemoryRouter>
      <ProductCard product={{ ...simpleProduct, image: "photo-123-abc" }} />
    </MemoryRouter>
  );
  expect(container.querySelector("img")).toHaveAttribute(
    "src",
    expect.stringContaining("photo-123-abc")
  );
});