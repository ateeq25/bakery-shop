
import { describe, test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CartProvider } from "../../context/CartContext";
import useCart from "../../hooks/useCart";
import Navbar from "./Navbar";

function CartTestControls() {
  const { dispatch } = useCart();

  return (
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
            quantity: 2,
            unitPrice: 6000,
          },
        })
      }
    >
      Add test item
    </button>
  );
}

function renderNavbar() {
  return render(
    <MemoryRouter>
      <CartProvider>
        <Navbar />
        <CartTestControls />
      </CartProvider>
    </MemoryRouter>,
  );
}

describe("Navbar cart badge", () => {
  test("displays zero when the cart is empty", () => {
    renderNavbar();

    expect(screen.getByLabelText("0 items in cart")).toBeInTheDocument();
  });

  test("displays the total quantity of items in the cart", () => {
    renderNavbar();

    fireEvent.click(screen.getByRole("button", { name: "Add test item" }));

    expect(screen.getByLabelText("2 items in cart")).toBeInTheDocument();
  });
});
