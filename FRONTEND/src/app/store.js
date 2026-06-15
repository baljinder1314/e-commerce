import { configureStore } from "@reduxjs/toolkit";
import productSlice from "../features/products/productSlice";
import userSlice from "../features/user/userSlice";
import adminProductSlice from "../features/admin/adminProductSlice";
import orderSlice from "../features/order/orderSlice";

const store = configureStore({
  reducer: {
    productSlice,
    userSlice,
    adminProductSlice,
    orderSlice,
  },
});

export default store;
