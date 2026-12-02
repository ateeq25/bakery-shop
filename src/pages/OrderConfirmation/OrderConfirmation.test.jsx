
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { describe, expect, test } from "vitest";
import OrderConfirmation from "./OrderConfirmation";

const mockOrder = {
  reference: "SC-123456",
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

function renderConfirmation(order = mockOrder) {
  const router = createMemoryRouter(
    [
      {
        path: "/order-confirmation",
        element: <OrderConfirmation />,
      },
    ],
    {
      initialEntries: [
        {
          pathname: "/order-confirmation",
          state: order ? { order } : null,
        },
      ],
    },
  );

  return render(<RouterProvider router={router} />);
}

describe("Order Confirmation page", () => {
  test("displays a successful payment message", () => {
    renderConfirmation();

    expect(
      screen.getByRole("heading", { name: /thank you for your order/i }),
    ).toBeInTheDocument();

    expect(screen.getByText(/payment successful/i)).toBeInTheDocument();
  });

  test("displays the payment reference", () => {
    renderConfirmation();

    expect(screen.getByText("SC-123456")).toBeInTheDocument();
  });

  test("displays customer and order details", () => {
    renderConfirmation();

    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
    expect(screen.getByText("jane@example.com")).toBeInTheDocument();
    expect(screen.getByText("08012345678")).toBeInTheDocument();
    expect(screen.getByText("Chocolate Fudge Cake")).toBeInTheDocument();
    expect(screen.getAllByText("₦25,000")).toHaveLength(3);
  });

  test("displays pickup instructions for pickup orders", () => {
    renderConfirmation();

    expect(screen.getByText("Pickup")).toBeInTheDocument();
    expect(
      screen.getByText(/bakery will contact you to arrange collection/i),
    ).toBeInTheDocument();
  });

  test("displays delivery details for delivery orders", () => {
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

    renderConfirmation(deliveryOrder);

    expect(screen.getByText("Delivery")).toBeInTheDocument();
    expect(screen.getByText("12 Example Street")).toBeInTheDocument();
    expect(screen.getByText("Central Area")).toBeInTheDocument();
    expect(screen.getByText("Zone A")).toBeInTheDocument();
    expect(screen.getByText("₦1,000")).toBeInTheDocument();
    expect(screen.getByText("₦26,000")).toBeInTheDocument();
  });

  test("provides a link back to the shop", () => {
    renderConfirmation();

    expect(
      screen.getByRole("link", { name: /continue shopping/i }),
    ).toHaveAttribute("href", "/shop");
  });

  test("displays a fallback when order information is unavailable", () => {
    renderConfirmation(null);

    expect(
      screen.getByRole("heading", { name: /order details unavailable/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /continue shopping/i }),
    ).toHaveAttribute("href", "/shop");
  });
});
