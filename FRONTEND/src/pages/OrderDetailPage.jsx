import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getOrderById } from "../features/order/orderApi";
import OrderDetailsCard from "../components/orders/OrderDetailsCard";

function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const res = await getOrderById(id);
        setOrder(res?.data || null);
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  return (
    <div className="min-h-screen bg-stone-50 px-5 lg:px-10 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-stone-900">Order Details</h1>
        <p className="mt-2 text-sm text-stone-500">
          View the full order details for a specific purchase.
        </p>

        {loading ? (
          <div className="mt-6 rounded-2xl border border-stone-100 bg-white p-8 text-center text-stone-400">
            Loading order details...
          </div>
        ) : !order ? (
          <div className="mt-6 rounded-2xl border border-stone-100 bg-white p-8 text-center text-stone-400">
            Order not found.
          </div>
        ) : (
          <div className="mt-6">
            <OrderDetailsCard order={order} />
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderDetailPage;
