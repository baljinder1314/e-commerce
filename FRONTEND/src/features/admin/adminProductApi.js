import api from "../../services/api";

export const adminAllProductsIs = async () => {
  const res = await api.get("/product/admin/products");
  return res.data;
};

export const adminDeleteProduct = async (productId) => {
  const res = await api.delete(`/product/${productId}`);
  return res.data;
};

export const adminAddProduct = async (productData) => {
  const formData = new FormData();

  formData.append("name", productData.name);
  formData.append("description", productData.description);
  formData.append("price", productData.price);
  formData.append("cetagory", productData.cetagory);
  formData.append("stock", productData.stock);

  productData.image.forEach((file) => {
    formData.append("image", file);
  });

  const res = await api.post("/product", formData);

  return res.data;
};
export const adminUpdateProduct = async (productData) => {
  const formData = new FormData();

  formData.append("name", productData.name);
  formData.append("description", productData.description);
  formData.append("price", productData.price);
  formData.append("cetagory", productData.cetagory);
  formData.append("stock", productData.stock);

  // Optional image
  if (productData.image && productData.image.length > 0) {
    productData.image.forEach((file) => {
      formData.append("image", file);
    });
  }

  const res = await api.put(`/product/${productData._id}`, formData);

  return res.data;
};
