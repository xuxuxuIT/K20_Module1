import { products } from "../data/products";

// State ban đầu của cả app
export const initialState = {
  products,
  cart: [],
  category: "all",
  keyword: "",
};

export function shopReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const existing = state.cart.find((item) => item.id === product.id);

      const cart = existing
        ? state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...state.cart, { ...product, quantity: 1 }];

      return { ...state, cart };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case "UPDATE_QUANTITY": {
      const { id, quantity } = action.payload;

      const safeQuantity = Number.isNaN(quantity)
        ? 1
        : Math.max(1, Math.floor(quantity));

      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === id ? { ...item, quantity: safeQuantity } : item,
        ),
      };
    }

    case "SET_FILTER":
      return { ...state, ...action.payload };

    default:
      return state;
  }
}
