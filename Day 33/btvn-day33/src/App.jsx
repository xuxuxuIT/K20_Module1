import { useEffect, useState } from "react";

import UserProfileCard from "./components/UserProfileCard";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";

function App() {
  // Chuyển đổi giữa bài 1 và bài 2
  const [currentPage, setCurrentPage] = useState("user");

  // =========================
  // BÀI 1: USER PROFILE
  // =========================

  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);

  useEffect(() => {
    if (currentPage !== "user") return;

    const controller = new AbortController();

    const fetchUser = async () => {
      try {
        setUserLoading(true);
        setUserError(null);

        const res = await fetch(`https://dummyjson.com/users/${userId}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`Không tìm thấy người dùng (mã lỗi ${res.status})`);
        }

        const data = await res.json();

        setUser(data);
      } catch (err) {
        if (err.name === "AbortError") return;

        setUser(null);
        setUserError(`Lỗi: ${err.message}`);
      } finally {
        if (!controller.signal.aborted) {
          setUserLoading(false);
        }
      }
    };

    fetchUser();

    return () => controller.abort();
  }, [userId, currentPage]);

  // =========================
  // BÀI 2: E-COMMERCE
  // =========================

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [productLoading, setProductLoading] = useState(false);
  const [productError, setProductError] = useState(null);

  useEffect(() => {
    if (currentPage !== "product") return;

    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setProductLoading(true);
        setProductError(null);

        const url = searchTerm.trim()
          ? `https://dummyjson.com/products/search?q=${encodeURIComponent(searchTerm.trim())}`
          : "https://dummyjson.com/products?limit=10";

        const res = await fetch(url, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Không thể tải danh sách sản phẩm!");
        }

        const data = await res.json();

        setProducts(data.products);
      } catch (err) {
        if (err.name === "AbortError") return;

        setProducts([]);
        setProductError(`Lỗi: ${err.message}`);
      } finally {
        if (!controller.signal.aborted) {
          setProductLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [searchTerm, currentPage]);

  // Hàm thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (product, finalPrice) => {
    const price = finalPrice.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    alert(`Đã thêm ${product.title} vào giỏ hàng với giá $${price}!`);
  };

  // =========================
  // GIAO DIỆN CHUNG
  // =========================

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        {/* Chuyển đổi bài tập */}
        <div className="mb-6 flex justify-center gap-4">
          <button
            onClick={() => setCurrentPage("user")}
            className={`rounded px-4 py-2 text-white ${
              currentPage === "user" ? "bg-indigo-600" : "bg-slate-500"
            }`}
          >
            Bài 1: User Profile
          </button>

          <button
            onClick={() => setCurrentPage("product")}
            className={`rounded px-4 py-2 text-white ${
              currentPage === "product" ? "bg-indigo-600" : "bg-slate-500"
            }`}
          >
            Bài 2: Products
          </button>
        </div>

        {/* =========================
            HIỂN THỊ BÀI 1
        ========================= */}

        {currentPage === "user" && (
          <div className="mx-auto max-w-md">
            <h1 className="mb-4 text-center text-2xl font-bold">
              Người dùng #{userId}
            </h1>

            <div className="mb-4 flex justify-between gap-3">
              <button
                onClick={() => setUserId(userId - 1)}
                disabled={userId <= 1}
                className="rounded bg-slate-700 px-4 py-2 text-white disabled:bg-gray-300"
              >
                User Trước
              </button>

              <button
                onClick={() => setUserId(userId + 1)}
                className="rounded bg-indigo-600 px-4 py-2 text-white"
              >
                User Tiếp Theo
              </button>
            </div>

            {userLoading && (
              <p className="text-center text-gray-500">
                Đang tải dữ liệu người dùng...
              </p>
            )}

            {userError && (
              <p className="rounded border border-red-300 bg-red-50 p-3 text-center text-red-600">
                {userError}
              </p>
            )}

            {!userLoading && !userError && user && (
              <UserProfileCard user={user} />
            )}
          </div>
        )}

        {/* =========================
            HIỂN THỊ BÀI 2
        ========================= */}

        {currentPage === "product" && (
          <div>
            <h1 className="mb-6 text-center text-2xl font-bold">
              E-commerce Product Explorer
            </h1>

            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            {productLoading && (
              <p className="text-center text-gray-500">Đang tải sản phẩm...</p>
            )}

            {productError && (
              <p className="rounded border border-red-300 bg-red-50 p-3 text-center text-red-600">
                {productError}
              </p>
            )}

            {!productLoading && !productError && products.length === 0 && (
              <p className="text-center text-gray-500">
                Không tìm thấy sản phẩm nào!
              </p>
            )}

            {!productLoading && !productError && products.length > 0 && (
              <ProductList products={products} onAddToCart={handleAddToCart} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
