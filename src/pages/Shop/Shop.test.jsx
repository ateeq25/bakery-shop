import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Shop from "./Shop";
import { products } from "../../data/products";

function renderShop(path = "/shop") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Shop />
    </MemoryRouter>
  );
}

const productHeadings = () => screen.getAllByRole("heading", { level: 3 });

test("shows every product by default", () => {
  renderShop();
  expect(productHeadings()).toHaveLength(products.length);
  expect(screen.getByRole("status")).toHaveTextContent(
    `Showing ${products.length} of ${products.length} bakes`
  );
  expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
});

test("starts filtered when the URL has a category", () => {
  renderShop("/shop?category=cakes");

  const cakes = products.filter((product) => product.category === "cakes");
  expect(productHeadings()).toHaveLength(cakes.length);
  expect(screen.queryByRole("heading", { name: "Meat pie" })).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Cakes" })).toHaveAttribute("aria-pressed", "true");
});

test("ignores an unknown category in the URL", () => {
  renderShop("/shop?category=nonsense");
  expect(productHeadings()).toHaveLength(products.length);
  expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
});

test("filters when a category button is clicked, and resets with All", async () => {
  const user = userEvent.setup();
  renderShop();

  await user.click(screen.getByRole("button", { name: "Cookies" }));
  expect(screen.getByRole("heading", { name: "Chocolate chip cookies" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Red velvet cake" })).not.toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "All" }));
  expect(productHeadings()).toHaveLength(products.length);
});

test("filters as the customer types in the search box", async () => {
  const user = userEvent.setup();
  renderShop();

  await user.type(screen.getByRole("searchbox", { name: /search bakes/i }), "croissant");

  expect(productHeadings()).toHaveLength(1);
  expect(screen.getByRole("heading", { name: "Butter croissant" })).toBeInTheDocument();
});

test("combines the category filter with the search", async () => {
  const user = userEvent.setup();
  renderShop("/shop?category=cakes");

  await user.type(screen.getByRole("searchbox", { name: /search bakes/i }), "velvet");

  expect(productHeadings()).toHaveLength(1);
  expect(screen.getByRole("heading", { name: "Red velvet cake" })).toBeInTheDocument();
});

test("shows an empty state that can be cleared", async () => {
  const user = userEvent.setup();
  renderShop();
  const searchBox = screen.getByRole("searchbox", { name: /search bakes/i });

  await user.type(searchBox, "zzzz");
  expect(screen.getByRole("heading", { name: /no bakes found/i })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Clear filters" }));

  expect(searchBox).toHaveValue("");
  expect(productHeadings()).toHaveLength(products.length);
});