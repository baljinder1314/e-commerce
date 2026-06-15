import React, { useState } from "react";
import { toast } from "react-toastify";
import { placeOrder } from "../../features/order/orderApi";

function PlaceOrderForm({ product, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!product?._id) return;

    try {
      setLoading(true);
      const payload = {
        items: [{ product: product._id, quantity: 1 }],
        shippingAddress,
        paymentMethod,
      };

      await placeOrder(payload);
      toast.success("Order placed successfully");
      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
    >
      <h3 className="text-lg font-semibold text-stone-900">Place order</h3>
      <p className="mt-1 text-sm text-stone-500">
        Fill your shipping details and confirm the order.
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <input
          required
          placeholder="Full name"
          value={shippingAddress.fullName}
          onChange={(e) =>
            setShippingAddress({ ...shippingAddress, fullName: e.target.value })
          }
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Phone"
          value={shippingAddress.phone}
          onChange={(e) =>
            setShippingAddress({ ...shippingAddress, phone: e.target.value })
          }
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Street"
          value={shippingAddress.street}
          onChange={(e) =>
            setShippingAddress({ ...shippingAddress, street: e.target.value })
          }
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm md:col-span-2"
        />
        <input
          required
          placeholder="City"
          value={shippingAddress.city}
          onChange={(e) =>
            setShippingAddress({ ...shippingAddress, city: e.target.value })
          }
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="State"
          value={shippingAddress.state}
          onChange={(e) =>
            setShippingAddress({ ...shippingAddress, state: e.target.value })
          }
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Pincode"
          value={shippingAddress.pincode}
          onChange={(e) =>
            setShippingAddress({ ...shippingAddress, pincode: e.target.value })
          }
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-sm font-medium text-stone-700">
          Payment method
        </label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="rounded-xl border border-stone-200 px-3 py-2 text-sm"
        >
          <option value="cod">Cash on Delivery</option>
          <option value="razorpay">Razorpay</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
      >
        {loading ? "Placing order..." : "Confirm order"}
      </button>
    </form>
  );
}

export default PlaceOrderForm;
