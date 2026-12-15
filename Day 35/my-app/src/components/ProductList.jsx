import { useShop } from "../context/useShop";
import ProductItem from "./ProductItem";

function ProductList() {
  const { products, keyword, category } = useShop();

  const filteredProducts = products.filter((product) => {
    const matchName = product.name
      .toLowerCase()
      .includes(keyword.trim().toLowerCase());
    const matchCategory = category === "all" || product.category === category;
    return matchName && matchCategory;
  });

  if (filteredProducts.length === 0) {
    return <p className="text-center text-gray-500 py-12"></p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProducts.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
