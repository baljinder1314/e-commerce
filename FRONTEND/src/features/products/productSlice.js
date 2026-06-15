import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
  },

  reducers: {
    addProducts: (state, actions) => {
      state.products = actions.payload;
    },
  },
});

export const { addProducts } = productSlice.actions;
export default productSlice.reducer;
