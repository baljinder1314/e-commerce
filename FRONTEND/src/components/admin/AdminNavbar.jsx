import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { toast } from "react-toastify";
import api from "../../services/api";
import { removeUser } from "../../features/user/userSlice";
import { useDispatch } from "react-redux";

function AdminNavbar() {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch()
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
    <>
      {/* ── Header ─────────────────────────────────── */}
      <div className="flex flex-col mx-10 sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-stone-400 font-medium mb-1.5">
            Admin
          </p>
          <Link to={"/admin"} className="text-3xl font-['Instrument_Serif',serif] text-stone-900">
            Dashboard
          </Link>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/manage-product"
            className="bg-white border border-stone-200 text-stone-700 text-sm font-semibold px-4 py-2.5 rounded-xl hover:border-stone-900 transition-colors font-['DM_Sans',sans-serif]"
          >
            Manage Products
          </Link>
          <Link
            to="/admin/orders"
            className="bg-stone-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-stone-700 transition-colors font-['DM_Sans',sans-serif]"
          >
            Manage Orders
          </Link>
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
        </div>
      </div>
    </>
  );
}

export default AdminNavbar;
