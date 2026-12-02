import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "../../routes";
import { CartProvider } from "../../context/CartContext";

export default function Payment() {
  return <h1>Payment</h1>;
}

function renderAt(path = "/checkout") {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  });

  return render(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>,
  );
}

async function addProductToCart(user, productId) {
  const { unmount } = renderAt(`/shop/${productId}`);

  await user.click(screen.getByRole("button", { name: /add to cart/i }));

  unmount();
  renderAt();
}

beforeEach(() => {
  localStorage.clear();
});

describe("Checkout page", () => {
  test("shows an empty state when the cart is empty", () => {
    renderAt();

    expect(
      screen.getByRole("heading", { name: /your cart is empty/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /browse products/i }),
    ).toHaveAttribute("href", "/shop");
  });

  test("displays customer contact fields", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
  });

  test("selects pickup by default", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    expect(screen.getByRole("radio", { name: /pickup/i })).toBeChecked();

    expect(
      screen.getByText(/bakery will contact you to arrange/i),
    ).toBeInTheDocument();

    expect(
      screen.queryByLabelText(/delivery address/i),
    ).not.toBeInTheDocument();
  });

  test("displays delivery fields when delivery is selected", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    await user.click(screen.getByRole("radio", { name: /delivery/i }));

    expect(screen.getByLabelText(/delivery address/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/area or neighbourhood/i)).toBeInTheDocument();

    expect(screen.getByLabelText(/delivery zone/i)).toBeInTheDocument();
  });

  test("updates the delivery fee when a zone is selected", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    await user.click(screen.getByRole("radio", { name: /delivery/i }));

    await user.selectOptions(screen.getByLabelText(/delivery zone/i), "zone-b");

    expect(screen.getByText("₦2,000")).toBeInTheDocument();
  });

  test("updates the total when a delivery zone is selected", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    await user.click(screen.getByRole("radio", { name: /delivery/i }));

    await user.selectOptions(screen.getByLabelText(/delivery zone/i), "zone-b");

    expect(screen.getByText("₦27,000")).toBeInTheDocument();
  });

  test("removes delivery details and fee when switching back to pickup", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    await user.click(screen.getByRole("radio", { name: /delivery/i }));

    await user.selectOptions(screen.getByLabelText(/delivery zone/i), "zone-b");

    await user.click(screen.getByRole("radio", { name: /pickup/i }));

    expect(
      screen.queryByLabelText(/delivery address/i),
    ).not.toBeInTheDocument();

    expect(screen.getByText("Free")).toBeInTheDocument();
  });

  test("displays the order subtotal", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    const subtotalLabel = screen.getByText("Subtotal");
    const subtotalRow = subtotalLabel.parentElement;

    expect(subtotalRow).toHaveTextContent("₦25,000");
  });

  test("navigates to payment with a valid pickup order", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await user.type(
      screen.getByLabelText(/email address/i),
      "jane@example.com",
    );
    await user.type(screen.getByLabelText(/phone number/i), "08012345678");

    await user.click(
      screen.getByRole("button", { name: /continue to payment/i }),
    );

    expect(
      await screen.findByRole("heading", { name: /payment/i }),
    ).toBeInTheDocument();
  });

  test("navigates to payment with a valid delivery order", async () => {
    const user = userEvent.setup();
    await addProductToCart(user, "chocolate-fudge-cake");

    await user.type(screen.getByLabelText(/full name/i), "Jane Doe");
    await user.type(
      screen.getByLabelText(/email address/i),
      "jane@example.com",
    );
    await user.type(screen.getByLabelText(/phone number/i), "08012345678");

    await user.click(screen.getByRole("radio", { name: /delivery/i }));

    await user.type(
      screen.getByLabelText(/delivery address/i),
      "12 Example Street",
    );

    await user.type(
      screen.getByLabelText(/area or neighbourhood/i),
      "Central Area",
    );

    await user.selectOptions(screen.getByLabelText(/delivery zone/i), "zone-a");

    await user.click(
      screen.getByRole("button", { name: /continue to payment/i }),
    );

    expect(
      await screen.findByRole("heading", { name: /payment/i }),
    ).toBeInTheDocument();
  });
});
