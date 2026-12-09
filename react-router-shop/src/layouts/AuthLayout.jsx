import { NavLink, Outlet } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-white"
  }`;

function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 text-gray-800">
      <div className="flex gap-2 mb-6">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/sign-in" className={linkClass}>
          Sign In
        </NavLink>
        <NavLink to="/sign-up" className={linkClass}>
          Sign Up
        </NavLink>
      </div>
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
