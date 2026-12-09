import { Link } from "react-router-dom";
import { formatPrice } from "../data/products";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
      <img
        src={product.thumbnail}
        alt={product.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-blue-600 font-bold mb-3">
          {formatPrice(product.price)}
        </p>
        <Link
          to={`/products/${product.id}`}
          className="block text-center border border-blue-600 text-blue-600 rounded py-2 hover:bg-blue-50"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
