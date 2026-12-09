import { Link, NavLink } from "react-router-dom";
import { useCart } from "./CartContext";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
  }`;

function Header() {
  const { totalQuantity } = useCart();

  return (
    <header className="bg-white shadow sticky top-0">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-xl font-bold text-blue-600">
          ShopRouter
        </Link>
        <div className="flex gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart ({totalQuantity})
          </NavLink>
          <NavLink to="/sign-in" className={linkClass}>
            Sign In
          </NavLink>
          <NavLink to="/sign-up" className={linkClass}>
            Sign Up
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Header;
