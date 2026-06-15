import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { cancelMyOrder, getMyOrders } from "../features/order/orderApi";

const statusStyles = {
  pending: "bg-stone-100 text-stone-700",
  processing: "bg-blue-50 text-blue-700",
  shipped: "bg-amber-50 text-amber-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-rose-50 text-rose-700",
};

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelingId, setCancelingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await getMyOrders();
      setOrders(res?.data?.orders || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    try {
      setCancelingId(orderId);
      const res = await cancelMyOrder(orderId);
      console.log(res.data)
      toast.success("Order cancelled successfully");
      fetchOrders();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to cancel order");
    } finally {
      setCancelingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 px-5 lg:px-10 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-stone-900">My Orders</h1>
          <p className="text-sm text-stone-500 mt-2">
            Track your recent purchases and delivery status.
          </p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-stone-100 p-8 text-center text-stone-400">
            Loading your orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-100 p-8 text-center text-stone-400">
            You have no orders yet.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl border border-stone-100 p-5"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                  <div>
                    <p className="text-sm font-semibold text-stone-900">
                      Order #{order._id}
                    </p>
                    <p className="text-sm text-stone-500">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status] || "bg-stone-100 text-stone-700"}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="space-y-2">
                  {order.items?.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-stone-700">
                          {item.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-stone-800">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-stone-600">
                  <span>Payment: {order.paymentMethod}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-stone-900">
                      Total: ₹{(order.totalPrice || 0).toLocaleString("en-IN")}
                    </span>
                    {order.status === "pending" && (
                      <button
                        onClick={() => handleCancelOrder(order._id)}
                        disabled={cancelingId === order._id}
                        className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-100 disabled:opacity-60"
                      >
                        {cancelingId === order._id
                          ? "Cancelling..."
                          : "Cancel Order"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
