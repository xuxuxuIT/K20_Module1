import { formatPrice } from "../data/data.js";

export default function ProductCard(p) {
  return `
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <img src="${p.thumbnail}" alt="${p.name}" class="h-48 w-full object-cover" />
      <div class="p-4">
        <h3 class="font-semibold">${p.name}</h3>
        <p class="text-blue-600 font-bold mb-3">${formatPrice(p.price)}</p>
        <a href="/products/${p.id}"
           class="block text-center border border-blue-600 text-blue-600 rounded py-2 hover:bg-blue-50">
          Xem chi tiết
        </a>
      </div>
    </div>`;
}
