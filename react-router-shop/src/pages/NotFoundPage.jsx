import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-6xl font-bold text-blue-600 mb-2">404</h1>
      <p className="mb-6">Trang bạn tìm không tồn tại.</p>
      <div className="flex justify-center gap-3">
        <Link
          to="/"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Về trang chủ
        </Link>
        <Link
          to="/products"
          className="border border-blue-600 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50"
        >
          Xem sản phẩm
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
