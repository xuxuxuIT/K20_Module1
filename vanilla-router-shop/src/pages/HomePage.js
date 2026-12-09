import { products } from "../data/data.js";
import ProductCard from "./ProductCard.js";

const button = "bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700";

export default function HomePage() {
  const featured = products.slice(0, 3).map(ProductCard).join("");
  return `
    <section class="text-center py-16 bg-blue-50 rounded-xl mb-8">
      <h1 class="text-4xl font-bold mb-3">Chào mừng đến ShopRouter</h1>
      <p class="text-gray-600 mb-6">Mua sắm đơn giản, chuyển trang không cần tải lại.</p>
      <a href="/products" class="inline-block ${button}">Xem sản phẩm</a>
    </section>
    <h2 class="text-2xl font-bold mb-4">Sản phẩm nổi bật</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">${featured}</div>`;
}
