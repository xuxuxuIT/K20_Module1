import { Link } from "react-router-dom";
import { useCart } from "../components/CartContext";
import { formatPrice } from "../data/products";

function CartPage() {
  const { cartItems, removeFromCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-4">Giỏ hàng đang trống</h1>
        <Link
          to="/products"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Đi mua sắm
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Giỏ hàng</h1>
      <div className="space-y-3">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white p-4 rounded shadow"
          >
            <img
              src={item.thumbnail}
              alt={item.name}
              className="w-20 h-20 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-600">
                {formatPrice(item.price)} x {item.quantity}
              </p>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-600 hover:underline"
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
      <p className="text-right text-xl font-bold mt-6">
        Tổng: {formatPrice(totalPrice)}
      </p>
    </>
  );
}

export default CartPage;
