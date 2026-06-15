import api from "../../services/api";

export const placeOrder = async (payload) => {
  const res = await api.post("/orders", payload);
  return res.data;
};

export const getMyOrders = async () => {
  const res = await api.get("/orders/my-orders");
  return res.data;
};

export const getOrderById = async (orderId) => {
  const res = await api.get(`/orders/${orderId}`);
  return res.data;
};

export const updateOrderStatus = async (orderId, status) => {
  const res = await api.put(`/orders/${orderId}/status`, { status });
  return res.data;
};

export const cancelMyOrder = async (orderId) => {
  const res = await api.put(`/orders/${orderId}/cancel`);
  
  return res.data;
};

export const getAdminOrders = async (status = "") => {
  const res = await api.get(
    `/orders/admin/all${status ? `?status=${status}` : ""}`,
  );
  return res.data;
};
