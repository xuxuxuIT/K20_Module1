import { products } from "../data/data.js";
import ProductCard from "./ProductCard.js";

export default function ProductListPage() {
  const cards = products.map(ProductCard).join("");
  return `
    <h1 class="text-3xl font-bold mb-6">Tất cả sản phẩm</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div>`;
}
