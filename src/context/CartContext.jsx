
import { createContext, useReducer, useEffect } from "react";
import { cartReducer } from "./cartReducer";
import useLocalStorage from "../hooks/useLocalStorage";

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [storedCart, setStoredCart] = useLocalStorage("sweet-crumbs-cart", []);

  const [cart, dispatch] = useReducer(cartReducer, storedCart);

  useEffect(() => {
    setStoredCart(cart);
  }, [cart, setStoredCart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
