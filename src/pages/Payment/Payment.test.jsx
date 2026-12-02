
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { vi, beforeEach, describe, expect, test } from "vitest";
import { CartProvider } from "../../context/CartContext";
import Payment from "./Payment";
import { processPayment } from "../../services/paymentService";

vi.mock("../../services/paymentService", () => ({
  processPayment: vi.fn(),
}));

const mockOrder = {
  customer: {
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "08012345678",
  },
  fulfilment: {
    type: "pickup",
  },
  items: [
    {
      cartItemId: "cart-item-1",
      productId: "chocolate-fudge-cake",
      name: "Chocolate Fudge Cake",
      price: 25000,
      quantity: 1,
      selectedOptions: [],
    },
  ],
  subtotal: 25000,
  deliveryFee: 0,
  total: 25000,
};

const storedCartItem = {
  ...mockOrder.items[0],
};

function renderAtPayment(order = mockOrder) {
  const router = createMemoryRouter(
    [
      {
        path: "/payment",
        element: <Payment />,
      },
      {
        path: "/order-confirmation",
        element: <h1>Order confirmation</h1>,
      },
      {
        path: "/checkout",
        element: <h1>Checkout</h1>,
      },
      {
        path: "/cart",
        element: <h1>Cart</h1>,
      },
    ],
    {
      initialEntries: [
        {
          pathname: "/payment",
          state: order ? { order } : null,
        },
      ],
    },
  );

  return render(
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>,
  );
}

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});

describe("Payment page", () => {
  test("displays an error state when order information is unavailable", () => {
    renderAtPayment(null);

    expect(
      screen.getByRole("heading", {
        name: /order information unavailable/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /return to cart/i }),
    ).toHaveAttribute("href", "/cart");
  });

  test("displays customer and order information", () => {
    renderAtPayment();

    expect(
      screen.getByRole("heading", { name: /complete your payment/i }),
    ).toBeInTheDocument();

    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("08012345678")).toBeInTheDocument();

    expect(screen.getByText("Chocolate Fudge Cake")).toBeInTheDocument();
    expect(screen.getAllByText("₦25,000")).toHaveLength(3);
    expect(screen.getByText("Paystack")).toBeInTheDocument();
  });

  test("displays delivery address when the order uses delivery", () => {
    const deliveryOrder = {
      ...mockOrder,
      fulfilment: {
        type: "delivery",
        address: "12 Example Street",
        area: "Central Area",
        zone: "Zone A",
      },
      deliveryFee: 1000,
      total: 26000,
    };

    renderAtPayment(deliveryOrder);

    expect(screen.getByText("Delivery")).toBeInTheDocument();
    expect(screen.getByText("12 Example Street")).toBeInTheDocument();
    expect(screen.getByText("Central Area")).toBeInTheDocument();
    expect(screen.getByText("Zone A")).toBeInTheDocument();
    expect(screen.getByText("₦26,000")).toBeInTheDocument();
  });

  test("shows a processing state while payment is pending", async () => {
    const user = userEvent.setup();

    processPayment.mockReturnValue(new Promise(() => {}));

    renderAtPayment();

    const payButton = screen.getByRole("button", {
      name: /pay ₦25,000/i,
    });

    await user.click(payButton);

    expect(screen.getByRole("status")).toHaveTextContent(
      /processing your payment/i,
    );

    expect(payButton).toBeDisabled();
  });

  test("clears the cart and navigates to confirmation after successful payment", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "sweet-crumbs-cart",
      JSON.stringify([storedCartItem]),
    );

    processPayment.mockResolvedValue({
      status: "success",
      reference: "SC-123456",
    });

    renderAtPayment();

    await user.click(
      screen.getByRole("button", { name: /pay ₦25,000/i }),
    );

    expect(
      await screen.findByRole("heading", {
        name: /order confirmation/i,
      }),
    ).toBeInTheDocument();

    expect(processPayment).toHaveBeenCalledWith(mockOrder);
    expect(
      JSON.parse(localStorage.getItem("sweet-crumbs-cart")),
    ).toEqual([]);
  });

  test("displays an error and keeps the cart when payment fails", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "sweet-crumbs-cart",
      JSON.stringify([storedCartItem]),
    );

    processPayment.mockRejectedValue(
      new Error("Payment was unsuccessful. Please try again."),
    );

    renderAtPayment();

    await user.click(
      screen.getByRole("button", { name: /pay ₦25,000/i }),
    );

    expect(
      await screen.findByRole("alert"),
    ).toHaveTextContent(/payment was unsuccessful/i);

    expect(
      screen.getByRole("button", { name: /try payment again/i }),
    ).toBeInTheDocument();

    expect(
      JSON.parse(localStorage.getItem("sweet-crumbs-cart")),
    ).toEqual([storedCartItem]);
  });

  test("allows the customer to retry payment after a failure", async () => {
    const user = userEvent.setup();

    processPayment
      .mockRejectedValueOnce(new Error("Payment failed."))
      .mockResolvedValueOnce({
        status: "success",
        reference: "SC-123456",
      });

    renderAtPayment();

    await user.click(
      screen.getByRole("button", { name: /pay ₦25,000/i }),
    );

    await screen.findByRole("alert");

    await user.click(
      screen.getByRole("button", { name: /try payment again/i }),
    );

    expect(
      await screen.findByRole("heading", {
        name: /order confirmation/i,
      }),
    ).toBeInTheDocument();

    expect(processPayment).toHaveBeenCalledTimes(2);
  });
});
