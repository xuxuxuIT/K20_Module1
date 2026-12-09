import { products, formatPrice } from "../data/data.js";

const button = "bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700";

export default function ProductDetailPage(id) {
  const p = products.find((item) => item.id === Number(id));

  if (!p) {
    return `
      <div class="text-center py-16">
        <h1 class="text-2xl font-bold mb-4">Không tìm thấy sản phẩm</h1>
        <a href="/products" class="${button}">Quay lại danh sách</a>
      </div>`;
  }

  return `
    <div class="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow">
      <img src="${p.thumbnail}" alt="${p.name}" class="w-full rounded-lg" />
      <div>
        <h1 class="text-3xl font-bold mb-2">${p.name}</h1>
        <p class="text-2xl text-blue-600 font-bold mb-4">${formatPrice(p.price)}</p>
        <p class="text-gray-600 mb-6">${p.description}</p>
        <button data-add="${p.id}" class="${button}">Thêm vào giỏ</button>
      </div>
    </div>`;
}
