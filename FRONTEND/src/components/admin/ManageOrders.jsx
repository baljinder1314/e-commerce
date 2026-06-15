import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { setLoading, setOrders } from "../../features/order/orderSlice";
import {
  getAdminOrders,
  updateOrderStatus,
} from "../../features/order/orderApi";
import AdminNavbar from "./AdminNavbar";

const statusStyles = {
  pending: "bg-stone-100 text-stone-700",
  processing: "bg-blue-50 text-blue-700",
  shipped: "bg-amber-50 text-amber-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-rose-50 text-rose-700",
};

function ManageOrders() {
  const [statusFilter, setStatusFilter] = useState("");
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orderSlice);

  const fetchOrders = async () => {
    try {
      dispatch(setLoading(true));
      const res = await getAdminOrders(statusFilter);
      dispatch(setOrders(res?.data?.orders || []));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch orders");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, nextStatus) => {
    try {
      await updateOrderStatus(orderId, nextStatus);
      toast.success("Order status updated");
      fetchOrders();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to update status");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 px-5 lg:px-10 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-400">
              Admin
            </p>
            <h1 className="text-3xl font-bold text-stone-900">Manage Orders</h1>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-stone-200 rounded-xl px-4 py-2 text-sm"
          >
            <option value="">All Orders</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-stone-50 text-stone-500">
                <tr>
                  <th className="px-4 py-3 text-left">Order ID</th>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Items</th>
                  <th className="px-4 py-3 text-left">Total</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-8 text-center text-stone-400"
                    >
                      Loading orders...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-8 text-center text-stone-400"
                    >
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id} className="border-t border-stone-100">
                      <td className="px-4 py-3 font-semibold">#{order._id}</td>
                      <td className="px-4 py-3">
                        {order.user?.name || "Guest"}
                      </td>
                      <td className="px-4 py-3">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">{order.items?.length || 0}</td>
                      <td className="px-4 py-3">
                        ₹{(order.totalPrice || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status] || "bg-stone-100 text-stone-700"}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageOrders;
