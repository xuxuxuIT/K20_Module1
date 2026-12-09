import { Link, useParams } from "react-router-dom";
import { products, formatPrice } from "../data/products";
import { useCart } from "../components/CartContext";

function ProductDetailPage() {
  const { productId } = useParams(); // lấy :productId từ URL (là chuỗi)
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(productId));

  // Không có sản phẩm thì báo lỗi, không để trang trống
  if (!product) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-4">Không tìm thấy sản phẩm</h1>
        <Link
          to="/products"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow">
      <img
        src={product.thumbnail}
        alt={product.name}
        className="w-full rounded-lg"
      />
      <div>
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
        <p className="text-2xl text-blue-600 font-bold mb-4">
          {formatPrice(product.price)}
        </p>
        <p className="text-gray-600 mb-6">{product.description}</p>
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}

export default ProductDetailPage;
