import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import couponReducer from "./couponSlice";
import authReducer from "./authSlice";
import productsReducer from "./productsSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    coupons: couponReducer,
    auth: authReducer,
    products: productsReducer,
  },
});

export default store;
