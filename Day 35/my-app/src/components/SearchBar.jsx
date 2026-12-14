import { useShop } from "../context/useShop";

function SearchBar() {
  const { products, keyword, category, dispatch } = useShop();

  // Lấy danh sách danh mục không trùng từ dữ liệu sản phẩm
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <input
        type="text"
        value={keyword}
        onChange={(e) =>
          dispatch({ type: "SET_FILTER", payload: { keyword: e.target.value } })
        }
        placeholder="Tìm sản phẩm theo tên..."
        className="flex-1 border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={category}
        onChange={(e) =>
          dispatch({
            type: "SET_FILTER",
            payload: { category: e.target.value },
          })
        }
        className="border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {categories.map((c) => (
          <option key={c} value={c}>
            {c === "all" ? "Tất cả danh mục" : c}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SearchBar;
