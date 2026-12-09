import { getCart } from "../data/cart.js";
import { formatPrice } from "../data/data.js";

const button = "bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700";

export default function CartPage() {
  const cart = getCart();

  if (cart.length === 0) {
    return `
      <div class="text-center py-16">
        <h1 class="text-2xl font-bold mb-4">Giỏ hàng đang trống</h1>
        <a href="/products" class="${button}">Đi mua sắm</a>
      </div>`;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const rows = cart
    .map(
      (item) => `
      <div class="flex items-center gap-4 bg-white p-4 rounded shadow">
        <img src="${item.thumbnail}" alt="${item.name}" class="w-20 h-20 object-cover rounded" />
        <div class="flex-1">
          <h3 class="font-semibold">${item.name}</h3>
          <p class="text-gray-600">${formatPrice(item.price)} x ${item.quantity}</p>
        </div>
        <button data-remove="${item.id}" class="text-red-600 hover:underline">Xóa</button>
      </div>`,
    )
    .join("");

  return `
    <h1 class="text-3xl font-bold mb-6">Giỏ hàng</h1>
    <div class="space-y-3">${rows}</div>
    <p class="text-right text-xl font-bold mt-6">Tổng: ${formatPrice(total)}</p>`;
}
