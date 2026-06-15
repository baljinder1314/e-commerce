import React from "react";

function OrderDetailsCard({ order }) {
  if (!order) return null;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-stone-900">
            Order #{order._id}
          </p>
          <p className="text-sm text-stone-500">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
          {order.status}
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {order.items?.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-xl bg-stone-50 px-3 py-2"
          >
            <div>
              <p className="text-sm font-medium text-stone-700">{item.name}</p>
              <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
            </div>
            <p className="text-sm font-semibold text-stone-800">
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 text-sm text-stone-600">
        <p>Payment: {order.paymentMethod}</p>
        <p className="mt-1 font-semibold text-stone-900">
          Total: ₹{(order.totalPrice || 0).toLocaleString("en-IN")}
        </p>
      </div>
    </div>
  );
}

export default OrderDetailsCard;
