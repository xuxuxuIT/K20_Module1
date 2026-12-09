import "./index.css";
import { render, navigate } from "./router/index.js";
import { addToCart, removeFromCart } from "./data/cart.js";

// Mọi cú click trên trang
document.addEventListener("click", function (e) {
  // 1. Bấm link nội bộ (href bắt đầu bằng "/")
  const link = e.target.closest("a");
  const href = link ? link.getAttribute("href") : null;
  if (href && href.startsWith("/")) {
    e.preventDefault(); // chặn reload
    navigate(href);
    return;
  }

  // 2. Bấm "Thêm vào giỏ"
  const addButton = e.target.closest("[data-add]");
  if (addButton) {
    addToCart(Number(addButton.dataset.add));
    render(); // vẽ lại để số trên menu Cart cập nhật
    return;
  }

  // 3. Bấm "Xóa" trong giỏ
  const removeButton = e.target.closest("[data-remove]");
  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
    render();
  }
});

// Gửi form đăng nhập / đăng ký (giả lập)
document.addEventListener("submit", function (e) {
  if (e.target.closest("[data-form]")) {
    e.preventDefault();
    alert("Thành công (demo)!");
    navigate("/");
  }
});

// Nút Back / Forward của trình duyệt
window.addEventListener("popstate", function () {
  render();
  window.scrollTo(0, 0);
});

// Vẽ trang đầu tiên
render();
