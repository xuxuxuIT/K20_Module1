import { useContext } from "react";
import { ShopContext } from "./ShopContext";

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop phải được dùng bên trong <ShopProvider>");
  }
  return context;
}
