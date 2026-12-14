import { useShop } from "../context/useShop";
import { formatPrice } from "../data/products";

function CartModal({ onClose }) {
  const { cart, totalQuantity, totalPrice, dispatch } = useShop();

  const updateQuantity = (id, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  };

  return (
    // Bấm nền tối thì đóng modal
    <div
      className="fixed inset-0 z-20 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Bấm trong khung trắng thì KHÔNG đóng */}
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">Giỏ hàng</h2>
          <button
            onClick={onClose}
            className="text-2xl leading-none text-gray-500 hover:text-gray-800"
          >
            &times;
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              Giỏ hàng đang trống.
            </p>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 border rounded-lg p-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      {formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 border rounded hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.id, Number(e.target.value))
                      }
                      className="w-14 text-center border rounded py-1"
                    />
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 border rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                    }
                    className="text-sm text-red-600 hover:underline"
                  >
                    Xóa
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t space-y-1">
          <div className="flex justify-between">
            <span>Tổng số lượng:</span>
            <b>{totalQuantity}</b>
          </div>
          <div className="flex justify-between text-lg">
            <span>Tổng tiền:</span>
            <b className="text-blue-600">{formatPrice(totalPrice)}</b>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartModal;
