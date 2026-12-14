import { useReducer } from "react";
import { ShopContext } from "./ShopContext";
import { shopReducer, initialState } from "./ShopReducer";

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, initialState);

  // Dữ liệu suy ra từ cart, tính lại mỗi lần render
  const totalQuantity = state.cart.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const totalPrice = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <ShopContext.Provider
      value={{ ...state, dispatch, totalQuantity, totalPrice }}
    >
      {children}
    </ShopContext.Provider>
  );
}
