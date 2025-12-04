import { createSlice } from "@reduxjs/toolkit";
import { findCoupon } from "../utils/coupons";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    coupon: null,
    adding: false,
  },
  reducers: {
    addToCart: (state, action) => {
      const { product, qty } = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        existing.qty += qty;
      } else {
        state.items.push({ product, qty });
      }
    },

    setQty: (state, action) => {
      const { id, qty } = action.payload;
      const item = state.items.find((i) => i.product.id === id);
      if (item) item.qty = qty;
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => i.product.id !== id);
    },

    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
    },

    applyCoupon: (state, action) => {
      const { code, cartTotal } = action.payload;
      const coupon = findCoupon(code);
      if (!coupon) {
        alert("Invalid coupon");
        return;
      }

      if (Date.now() > coupon.expires) {
        alert("Coupon expired");
        return;
      }

      if (cartTotal < coupon.minCart) {
        alert(`Minimum cart amount ₹${coupon.minCart} required`);
        return;
      }

      state.coupon = {
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
      };

      alert("Coupon applied successfully!");
    },

    removeCoupon: (state) => {
      state.coupon = null;
    },
  },
});

export const {
  addToCart,
  setQty,
  removeFromCart,
  clearCart,
  applyCoupon,
  removeCoupon,
} = cartSlice.actions;

export default cartSlice.reducer;
