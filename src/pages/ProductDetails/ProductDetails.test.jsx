
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "../../routes";
import { CartProvider } from "../../context/CartContext";

function renderAt(path) {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  });

  return render(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
});

test("displays the correct product details", () => {
  renderAt("/shop/chocolate-fudge-cake");

  expect(
    screen.getByRole("heading", { name: /chocolate fudge cake/i }),
  ).toBeInTheDocument();

  expect(
    screen.getByText(/three layers of moist chocolate sponge/i),
  ).toBeInTheDocument();

  expect(screen.getByText(/₦25,000/i)).toBeInTheDocument();
});

test("displays customisation options for a product", () => {
  renderAt("/shop/chocolate-fudge-cake");

  expect(screen.getByText("Size")).toBeInTheDocument();

  expect(
    screen.getByRole("radio", { name: /6-inch/i }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("radio", { name: /8-inch/i }),
  ).toBeInTheDocument();
});

test("supports products with multiple option groups", () => {
  renderAt("/shop/vanilla-birthday-cake");

  expect(screen.getByText("Size")).toBeInTheDocument();
  expect(screen.getByText("Flavour")).toBeInTheDocument();

  expect(
    screen.getByRole("radio", { name: "Vanilla" }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("radio", { name: /Strawberry/ }),
  ).toBeInTheDocument();
});

test("allows customers to select options and updates the price", async () => {
  const user = userEvent.setup();

  renderAt("/shop/chocolate-fudge-cake");

  await user.click(screen.getByRole("radio", { name: /8-inch/i }));

  expect(screen.getByText(/₦33,000/i)).toBeInTheDocument();
});

test("allows customers to change the quantity", async () => {
  const user = userEvent.setup();

  renderAt("/shop/chocolate-fudge-cake");

  const quantityInput = screen.getByRole("spinbutton", {
    name: /quantity/i,
  });

  await user.clear(quantityInput);
  await user.type(quantityInput, "3");

  expect(quantityInput).toHaveValue(3);
});

test("allows products without customisation options to be added", () => {
  renderAt("/shop/meat-pie");

  expect(
    screen.getByRole("heading", { name: /meat pie/i }),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /add to cart/i }),
  ).toBeInTheDocument();
});

test("adds a product to the cart", async () => {
  const user = userEvent.setup();

  renderAt("/shop/meat-pie");

  await user.click(
    screen.getByRole("button", { name: /add to cart/i }),
  );

  expect(
    screen.getByLabelText(/1 item in cart/i),
  ).toBeInTheDocument();
});

test("shows a not-found message for an invalid product", () => {
  renderAt("/shop/invalid-product");

  expect(
    screen.getByRole("heading", { name: /product not found/i }),
  ).toBeInTheDocument();
});

test("adds a customised product with the selected options and updated price", async () => {
  const user = userEvent.setup();

  renderAt("/shop/chocolate-fudge-cake");

  await user.click(screen.getByRole("radio", { name: /8-inch/i }));

  await user.click(screen.getByRole("button", { name: /add to cart/i }));

  expect(screen.getByLabelText(/1 item in cart/i)).toBeInTheDocument();

  expect(
    screen.getByText("Added to cart successfully."),
  ).toBeInTheDocument();
});

test("clears the success message when product options change", async () => {
  const user = userEvent.setup();

  renderAt("/shop/chocolate-fudge-cake");

  await user.click(
    screen.getByRole("button", { name: /add to cart/i }),
  );

  expect(
    screen.getByText("Added to cart successfully."),
  ).toBeInTheDocument();

  await user.click(screen.getByRole("radio", { name: /8-inch/i }));

  expect(
    screen.queryByText("Added to cart successfully."),
  ).not.toBeInTheDocument();
});

test("clears the success message when quantity changes", async () => {
  const user = userEvent.setup();

  renderAt("/shop/meat-pie");

  await user.click(
    screen.getByRole("button", { name: /add to cart/i }),
  );

  expect(
    screen.getByText("Added to cart successfully."),
  ).toBeInTheDocument();

  const quantityInput = screen.getByRole("spinbutton", {
    name: /quantity/i,
  });

  await user.clear(quantityInput);
  await user.type(quantityInput, "2");

  expect(
    screen.queryByText("Added to cart successfully."),
  ).not.toBeInTheDocument();
});
