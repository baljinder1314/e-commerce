import { createSlice } from "@reduxjs/toolkit";

const adminProductSlice = createSlice({
  name: "adminProduct",
  initialState: {
    products: [],
  },

  reducers: {
    setAdminProducts: (state, actions) => {
      state.products = actions.payload?.data?.products;
    },
    deleteAdminProduct: (state, actions) => {
      state.products = state.products.filter(
        (product) => product._id !== actions.payload?._id,
      );
    },
    addAdminProduct: (state, action) => {
      state.products.push(action.payload);
    },
  },
});

export const { setAdminProducts, addAdminProduct, deleteAdminProduct } =
  adminProductSlice.actions;
export default adminProductSlice.reducer;
