import Badge from "./Badge";

function ProductItem({ product, onAddToCart }) {
  const {
    title,
    price,
    discountPercentage,
    stock,
    thumbnail,
    images,
    availabilityStatus,
  } = product;

  const isOutOfStock = stock === 0 || availabilityStatus === "Out of Stock";

  const finalPrice = price * (1 - discountPercentage / 100);

  const formatPrice = (value) => {
    return `$${value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const productImage = thumbnail || images?.[0];

  return (
    <div
      className={`overflow-hidden rounded-xl bg-white p-4 shadow-md transition hover:-translate-y-1 hover:shadow-lg ${
        isOutOfStock ? "opacity-50" : ""
      }`}
    >
      <img
        src={productImage}
        alt={title}
        className="mb-4 h-44 w-full object-contain"
      />

      <h3 className="mb-3 min-h-12 font-semibold text-gray-800">{title}</h3>

      <div className="mb-3 flex flex-wrap gap-2">
        {discountPercentage > 0 && (
          <Badge type="discount">Giảm {discountPercentage}%</Badge>
        )}

        {isOutOfStock && <Badge type="out-of-stock">Hết hàng</Badge>}
      </div>

      <div className="mb-3 flex flex-col gap-1">
        {discountPercentage > 0 && (
          <span className="text-sm text-gray-400 line-through">
            {formatPrice(price)}
          </span>
        )}

        <strong className="text-xl text-red-600">
          {formatPrice(finalPrice)}
        </strong>
      </div>

      <p className="mb-4 text-sm text-gray-500">Số lượng còn lại: {stock}</p>

      <button
        disabled={isOutOfStock}
        onClick={() => onAddToCart(product, finalPrice)}
        className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
      </button>
    </div>
  );
}

export default ProductItem;
