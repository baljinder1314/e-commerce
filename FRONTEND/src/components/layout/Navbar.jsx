import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";
import { removeUser } from "../../features/user/userSlice";
import { ClipLoader } from "react-spinners";

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.userSlice);

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      const res = await api.post(`/user/logout`);
      dispatch(removeUser());

      navigate(`/`);
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.response?.data?.message[0],
      );
    }
    setLoading(false);
  };
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-stone-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-stone-900 tracking-tight"
        >
          ShopSphere
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-700">
          <Link
            to="/"
            className="hover:text-amber-600 transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            to="/product"
            className="hover:text-amber-600 transition-colors duration-200"
          >
            Products
          </Link>

          <Link
            to="/profile"
            className="hover:text-amber-600 transition-colors duration-200"
          >
            Profile
          </Link>

          <Link
            to="/orders"
            className="hover:text-amber-600 transition-colors duration-200"
          >
            Orders
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Login */}
          {user.user ? (
            <button
              disabled={loading}
              onClick={handleLogout}
              className="px-5 py-2 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 transition text-sm font-semibold cursor-pointer"
            >
              {loading ? (
                <>
                  <ClipLoader size={22} color="#fff" />
                </>
              ) : (
                "Logout"
              )}
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 transition text-sm font-semibold"
              >
                Login
              </Link>

              <Link
                to="/signUp"
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white transition text-sm font-semibold shadow-md"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
