import { useReducer } from "react";
import { ShopContext } from "./ShopContext";
import { shopReducer, initialState } from "./ShopReducer";

// mo quyen truy cap cho cac component con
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

  //cung cap du lieu cho cac component con
  return (
    <ShopContext.Provider
      value={{ ...state, dispatch, totalQuantity, totalPrice }}
    >
      {children}
    </ShopContext.Provider>
  );
}
