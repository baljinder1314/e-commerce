import api from "../../services/api";

export const allProducts = async (page = 1, searchItem) => {
  const params = new URLSearchParams();
  if (searchItem) params.append("search", searchItem);
  if (page) params.append("page", page);

  const url = `/product?${params.toString()}`;
  const res = await api(url);
  return res.data;
};

export const productInDetail = async (productId) => {
  const res = await api(`/product/${productId}`);
  return res.data;
};

export const searchProducts = async (searchItem) => {
  const res = await api(`/product?search=${searchItem}`);
  return res.data;
};
