import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function HomePage() {
  return (
    <>
      <section className="text-center py-16 bg-blue-50 rounded-xl mb-8">
        <h1 className="text-4xl font-bold mb-3">Chào mừng đến ShopRouter</h1>
        <p className="text-gray-600 mb-6">Mua sắm đơn giản với React Router.</p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Xem sản phẩm
        </Link>
      </section>

      <h2 className="text-2xl font-bold mb-4">Sản phẩm nổi bật</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.slice(0, 3).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default HomePage;
