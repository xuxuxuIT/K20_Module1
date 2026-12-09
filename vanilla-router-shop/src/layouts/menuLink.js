// Tạo một link menu. Nếu đang ở trang đó thì tô nền xanh
export default function menuLink(href, label, path) {
  const isActive = path === href || (href !== "/" && path.startsWith(href));
  const style = isActive
    ? "bg-blue-600 text-white"
    : "text-gray-700 hover:bg-gray-100";
  return `<a href="${href}" class="px-3 py-2 rounded ${style}">${label}</a>`;
}
