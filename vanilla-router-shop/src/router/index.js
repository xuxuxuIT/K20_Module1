import DefaultLayout from "../layouts/DefaultLayout.js";
import AuthLayout from "../layouts/AuthLayout.js";
import HomePage from "../pages/HomePage.js";
import ProductListPage from "../pages/ProductListPage.js";
import ProductDetailPage from "../pages/ProductDetailPage.js";
import CartPage from "../pages/CartPage.js";
import SignInPage from "../pages/SignInPage.js";
import SignUpPage from "../pages/SignUpPage.js";
import NotFoundPage from "../pages/NotFoundPage.js";

// doc url hien tai va render trang tuong ung
export function render() {
  const app = document.getElementById("app");
  const path = location.pathname; // ví dụ "/products/3"

  if (path === "/") {
    app.innerHTML = DefaultLayout(HomePage(), path);
  } else if (path === "/products") {
    app.innerHTML = DefaultLayout(ProductListPage(), path);
  } else if (path.startsWith("/products/")) {
    const id = path.split("/")[2]; // "/products/3" -> ["", "products", "3"] -> "3"
    app.innerHTML = DefaultLayout(ProductDetailPage(id), path);
  } else if (path === "/cart") {
    app.innerHTML = DefaultLayout(CartPage(), path);
  } else if (path === "/sign-in") {
    app.innerHTML = AuthLayout(SignInPage(), path);
  } else if (path === "/sign-up") {
    app.innerHTML = AuthLayout(SignUpPage(), path);
  } else {
    app.innerHTML = DefaultLayout(NotFoundPage(), path);
  }
}

// chuyen huong sang trang khac (khong reload)
export function navigate(path) {
  history.pushState({}, "", path); // đổi URL
  render(); // ve lai
  window.scrollTo(0, 0); // cuộn về đầu trang
}
