
import { describe, test, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CartProvider } from "./CartContext";
import useCart from "../hooks/useCart";

function CartConsumer() {
  const { cart, dispatch } = useCart();

  return (
    <>
      <p>Cart items: {cart.length}</p>
      <p>Quantity: {cart[0]?.quantity ?? 0}</p>

      <button
        onClick={() =>
          dispatch({
            type: "ADD_ITEM",
            payload: {
              cartItemId: "item-1",
              productId: "vanilla-cupcakes",
              name: "Vanilla cupcakes",
              basePrice: 6000,
              selectedOptions: [],
              quantity: 1,
              unitPrice: 6000,
            },
          })
        }
      >
        Add item
      </button>
    </>
  );
}

describe("CartContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("provides cart state and dispatch to consumers", () => {
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    );

    expect(screen.getByText("Cart items: 0")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Add item" }));

    expect(screen.getByText("Cart items: 1")).toBeInTheDocument();
  });

  test("saves cart items to localStorage when the cart changes", () => {
    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Add item" }));

    const savedCart = JSON.parse(
      localStorage.getItem("sweet-crumbs-cart"),
    );

    expect(savedCart).toHaveLength(1);
    expect(savedCart[0].productId).toBe("vanilla-cupcakes");
  });

  test("restores cart items from localStorage", () => {
    localStorage.setItem(
      "sweet-crumbs-cart",
      JSON.stringify([
        {
          cartItemId: "item-1",
          productId: "vanilla-cupcakes",
          name: "Vanilla cupcakes",
          basePrice: 6000,
          selectedOptions: [],
          quantity: 3,
          unitPrice: 6000,
        },
      ]),
    );

    render(
      <CartProvider>
        <CartConsumer />
      </CartProvider>,
    );

    expect(screen.getByText("Cart items: 1")).toBeInTheDocument();
    expect(screen.getByText("Quantity: 3")).toBeInTheDocument();
  });
});
