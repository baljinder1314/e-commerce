import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

// ─── Helpers ──────────────────────────────────────────────────────
const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

const STATUS_STYLES = {
  pending: "bg-stone-100 text-stone-600",
  processing: "bg-blue-50 text-blue-700",
  shipped: "bg-amber-50 text-amber-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-rose-50 text-rose-700",
};

// ─── KPI Card ─────────────────────────────────────────────────────
const KpiCard = ({ icon, label, value, sub, accent, delay }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className="bg-white rounded-2xl border border-stone-100 p-5"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "all 0.5s ease",
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${accent}`}
        >
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-stone-900 font-['DM_Sans',sans-serif]">
        {value}
      </p>
      <p className="text-xs text-stone-400 mt-1 font-['DM_Sans',sans-serif]">
        {label}
      </p>
      {sub && (
        <p className="text-[11px] text-emerald-600 font-semibold mt-2 font-['DM_Sans',sans-serif]">
          {sub}
        </p>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
//  ADMIN DASHBOARD
// ═══════════════════════════════════════════════════════════════════
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = useSelector((state) => state.userSlice?.user);

  useEffect(() => {
    if (user?.user?.role === "user") {
      navigate("/product");
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await api.get("/orders/admin/dashboard");
        setDashboardData(res.data?.data || null);
      } catch (error) {
        console.error(error);
        toast.error("Unable to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const stats = dashboardData?.metrics || null;
  const orders = dashboardData?.recentOrders || [];

  return (
    <div className="min-h-screen bg-stone-50">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&display=swap');`}</style>

      <div className="max-w-7xl mx-auto px-5 lg:px-12 py-8">
        {/* ── KPI Cards ──────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {loading ? (
            Array(4)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-stone-100 p-5 h-28 animate-pulse"
                />
              ))
          ) : (
            <>
              <KpiCard
                icon="💰"
                label="Total Revenue"
                value={fmt(stats?.totalRevenue || 0)}
                sub={`${stats?.ordersToday || 0} orders today`}
                accent="bg-emerald-50"
                delay={0}
              />
              <KpiCard
                icon="📦"
                label="Total Orders"
                value={stats?.totalOrders || 0}
                sub={`${stats?.ordersByStatus?.pending || 0} pending`}
                accent="bg-blue-50"
                delay={60}
              />
              <KpiCard
                icon="👥"
                label="Total Users"
                value={stats?.totalUsers || 0}
                sub={`${stats?.newUsersToday || 0} new today`}
                accent="bg-violet-50"
                delay={120}
              />
              <KpiCard
                icon="⚠️"
                label="Low Stock"
                value={stats?.lowStockProducts?.length || 0}
                sub="Needs restocking"
                accent="bg-amber-50"
                delay={180}
              />
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-stone-900 font-['DM_Sans',sans-serif]">
                Recent orders
              </h2>
              <Link
                to="/admin/orders"
                className="text-xs font-semibold text-stone-400 hover:text-stone-900 transition-colors font-['DM_Sans',sans-serif]"
              >
                View all →
              </Link>
            </div>
            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm font-['DM_Sans',sans-serif]">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wider text-stone-400">
                    <th className="px-2 py-2 font-medium">Order</th>
                    <th className="px-2 py-2 font-medium">Customer</th>
                    <th className="px-2 py-2 font-medium">Date</th>
                    <th className="px-2 py-2 font-medium text-right">Total</th>
                    <th className="px-2 py-2 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <tr key={i}>
                          <td colSpan={5} className="px-2 py-3">
                            <div className="h-6 bg-stone-100 rounded-lg animate-pulse" />
                          </td>
                        </tr>
                      ))
                  ) : orders.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-2 py-6 text-center text-sm text-stone-400"
                      >
                        No orders yet.
                      </td>
                    </tr>
                  ) : (
                    orders.map((o) => (
                      <tr
                        key={o._id}
                        className="border-t border-stone-50 hover:bg-stone-50 transition-colors"
                      >
                        <td className="px-2 py-3 font-semibold text-stone-800">
                          #{o._id}
                        </td>
                        <td className="px-2 py-3 text-stone-600">
                          {o.user?.name || "Guest"}
                        </td>
                        <td className="px-2 py-3 text-stone-400 text-xs">
                          {fmtDate(o.createdAt)}
                        </td>
                        <td className="px-2 py-3 text-right font-semibold text-stone-800">
                          {fmt(o.totalPrice || 0)}
                        </td>
                        <td className="px-2 py-3 text-right">
                          <span
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[o.status]}`}
                          >
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-stone-900 font-['DM_Sans',sans-serif]">
                Low stock alerts
              </h2>
              <span className="text-lg">⚠️</span>
            </div>
            {loading ? (
              <div className="space-y-3">
                {Array(3)
                  .fill(0)
                  .map((_, i) => (
                    <div
                      key={i}
                      className="h-12 bg-stone-100 rounded-lg animate-pulse"
                    />
                  ))}
              </div>
            ) : (stats?.lowStockProducts?.length || 0) === 0 ? (
              <p className="text-sm text-stone-400 font-['DM_Sans',sans-serif]">
                All products well-stocked ✓
              </p>
            ) : (
              <div className="space-y-3">
                {stats?.lowStockProducts?.map((p) => (
                  <Link
                    key={p._id}
                    to="/admin/products"
                    className="flex items-center justify-between p-3 rounded-xl bg-rose-50/50 hover:bg-rose-50 transition-colors group"
                  >
                    <span className="text-sm font-medium text-stone-700 font-['DM_Sans',sans-serif] truncate pr-2">
                      {p.name}
                    </span>
                    <span className="text-xs font-bold text-rose-600 bg-white px-2.5 py-1 rounded-full font-['DM_Sans',sans-serif] shrink-0">
                      {p.stock} left
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
