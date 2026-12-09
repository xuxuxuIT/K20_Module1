import menuLink from "./menuLink.js";
import { getCartCount } from "../data/cart.js";

export default function DefaultLayout(content, path) {
  return `
    <header class="bg-white shadow sticky top-0">
      <nav class="max-w-6xl mx-auto flex justify-between items-center p-4">
        <a href="/" class="text-xl font-bold text-blue-600">ShopRouter</a>
        <div class="flex gap-2">
          ${menuLink("/", "Home", path)}
          ${menuLink("/products", "Products", path)}
          ${menuLink("/cart", `Cart (${getCartCount()})`, path)}
          ${menuLink("/sign-in", "Sign In", path)}
          ${menuLink("/sign-up", "Sign Up", path)}
        </div>
      </nav>
    </header>
    <main class="max-w-6xl mx-auto p-4">${content}</main>
  `;
}
