import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "../../routes";
import { CartProvider } from "../../context/CartContext";
import { formatPrice } from "../../utils/formatPrice";

function renderAt(path = "/cart") {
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

describe("Cart page", () => {
  test("displays the empty cart state when there are no items", () => {
    renderAt();

    expect(
      screen.getByRole("heading", { name: /your cart is empty/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /browse products/i }),
    ).toHaveAttribute("href", "/shop");
  });

  test("displays cart items and their selected options", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/vanilla-birthday-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    expect(
      screen.getByRole("heading", { name: /vanilla birthday cake/i }),
    ).toBeInTheDocument();

    expect(screen.getByText(/6-inch \(serves 8\)/i)).toBeInTheDocument();
  });

  test("displays the correct number of items", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    expect(screen.getByText("1 item")).toBeInTheDocument();
  });

  test("increases the quantity when the increment button is clicked", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    await user.click(
      screen.getByRole("button", {
        name: /increase quantity of chocolate fudge cake/i,
      }),
    );

    expect(
      screen.getByRole("spinbutton", {
        name: /quantity of chocolate fudge cake/i,
      }),
    ).toHaveValue(2);
  });

  test("decreases the quantity when the decrement button is clicked", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    await user.click(
      screen.getByRole("button", {
        name: /increase quantity of chocolate fudge cake/i,
      }),
    );

    await user.click(
      screen.getByRole("button", {
        name: /decrease quantity of chocolate fudge cake/i,
      }),
    );

    expect(
      screen.getByRole("spinbutton", {
        name: /quantity of chocolate fudge cake/i,
      }),
    ).toHaveValue(1);
  });

  test("allows the user to enter a quantity manually", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    const quantityInput = screen.getByRole("spinbutton", {
      name: /quantity of chocolate fudge cake/i,
    });

    await user.click(quantityInput);
    await user.keyboard("{Control>}a{/Control}");
    await user.keyboard("3");

    expect(quantityInput).toHaveValue(3);
  });

  test("removes an item from the cart", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    await user.click(screen.getByRole("button", { name: /remove/i }));

    expect(
      screen.getByRole("heading", { name: /your cart is empty/i }),
    ).toBeInTheDocument();
  });

  test("calculates the correct subtotal", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    const summary = screen.getByRole("complementary");
    const subtotalRow = within(summary).getByText("Subtotal").parentElement;

    expect(
      within(subtotalRow).getByText(formatPrice(25000)),
    ).toBeInTheDocument();
  });

  test("persists cart contents after remounting", async () => {
    const user = userEvent.setup();
    const { unmount } = renderAt("/shop/chocolate-fudge-cake");

    await user.click(screen.getByRole("button", { name: /add to cart/i }));

    unmount();
    renderAt();

    expect(
      screen.getByRole("heading", { name: /chocolate fudge cake/i }),
    ).toBeInTheDocument();
  });
});
