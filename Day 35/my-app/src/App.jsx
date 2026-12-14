import { useState } from "react";
import { useShop } from "./context/useShop";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartModal from "./components/CartModal";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { totalQuantity } = useShop();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-xl font-bold text-blue-600">MiniShop</h1>
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Giỏ hàng ({totalQuantity})
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <SearchBar />
        <ProductList />
      </main>

      {isCartOpen && <CartModal onClose={() => setIsCartOpen(false)} />}
    </div>
  );
}

export default App;
