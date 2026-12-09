const button = "bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700";

export default function NotFoundPage() {
  return `
    <div class="text-center py-16">
      <h1 class="text-6xl font-bold text-blue-600 mb-2">404</h1>
      <p class="mb-6">Trang bạn tìm không tồn tại.</p>
      <a href="/" class="${button}">Về trang chủ</a>
    </div>`;
}
