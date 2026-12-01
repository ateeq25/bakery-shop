import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routes";
import { CartProvider } from "./context/CartContext";

function renderAt(path) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });

  render(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>,
  );
}

test("shows the navbar and home page at /", () => {
  renderAt("/");
  expect(screen.getByRole("navigation", { name: /main/i })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: /something sweet for every occasion/i,
    }),
  ).toBeInTheDocument();
});

test("navigates to the shop when the Shop link is clicked", async () => {
  const user = userEvent.setup();
  renderAt("/");

  await user.click(screen.getByRole("link", { name: "Shop" }));

  expect(
  screen.getByRole("heading", {
    level: 1,
    name: "Our Bakes",
  }),
).toBeInTheDocument();
});

test("keeps the navbar visible on other pages", () => {
  renderAt("/cart");
  expect(screen.getByRole("navigation", { name: /main/i })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /your cart/i }),
  ).toBeInTheDocument();
});

test("reads the product from the URL", () => {
  renderAt("/shop/chocolate-fudge-cake");

  expect(
    screen.getByRole("heading", {
      name: /chocolate fudge cake/i,
    }),
  ).toBeInTheDocument();
});

test("shows a not-found page for unknown URLs", () => {
  renderAt("/nonsense");
  expect(
    screen.getByRole("heading", { name: /page not found/i }),
  ).toBeInTheDocument();
});

test("shows the cart item count in the navbar", () => {
  renderAt("/");
  expect(screen.getByLabelText(/0 items in cart/i)).toBeInTheDocument();
});

test("shows the shared footer on every page", () => {
  renderAt("/cart");
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
});
