import { useShop } from "../context/useShop";
import { formatPrice } from "../data/products";

function ProductItem({ product }) {
  const { dispatch } = useShop();

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
      <img
        src={product.thumbnail}
        alt={product.name}
        className="h-44 w-full object-cover"
      />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-blue-600 mb-1">
          {product.category}
        </span>
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.description}</p>
        <p className="text-lg font-bold text-blue-600 mb-3">
          {formatPrice(product.price)}
        </p>
        <button
          onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}
          className="mt-auto bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
