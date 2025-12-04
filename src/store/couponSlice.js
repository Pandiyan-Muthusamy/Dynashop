import { createSlice } from "@reduxjs/toolkit";

const couponSlice = createSlice({
  name: "coupons",
  initialState: {
    list: [],
  },
  reducers: {
    createCoupon: (state, action) => {
      const { code, discount, days } = action.payload;
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + Number(days));
      state.list.push({
        code,
        discount: Number(discount),
        expiresAt: expiresAt.toISOString(),
        usedBy: [],
      });
      alert("Coupon created!");
    },
    deleteCoupon: (state, action) => {
      state.list = state.list.filter((c) => c.code !== action.payload);
      alert("Coupon deleted");
    },
    markCouponUsed: (state, action) => {
      const { code, userId } = action.payload;
      const coupon = state.list.find((c) => c.code === code);
      if (coupon && !coupon.usedBy.includes(userId)) {
        coupon.usedBy.push(userId);
      }
    },
  },
});

export const { createCoupon, deleteCoupon, markCouponUsed } =
  couponSlice.actions;
export default couponSlice.reducer;
