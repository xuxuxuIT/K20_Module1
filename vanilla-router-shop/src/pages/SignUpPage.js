const button = "bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700";

export default function SignUpPage() {
  return `
    <h1 class="text-2xl font-bold mb-6 text-center">Đăng ký</h1>
    <form data-form class="space-y-4">
      <input type="text" placeholder="Họ tên" required class="w-full border rounded px-3 py-2" />
      <input type="email" placeholder="Email" required class="w-full border rounded px-3 py-2" />
      <input type="password" placeholder="Mật khẩu" required class="w-full border rounded px-3 py-2" />
      <button class="w-full ${button}">Tạo tài khoản</button>
    </form>`;
}
