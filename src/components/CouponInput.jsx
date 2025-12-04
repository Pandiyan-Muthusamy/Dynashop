import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { applyCoupon } from "../store/cartSlice";

export default function CouponInput() {
  const [code, setCode] = useState("");
  const dispatch = useDispatch();
  const coupons = useSelector((s) => s.coupons.list);
  const user = useSelector((s) => s.auth.user);

  const handleApply = () => {
    if (!code) return alert("Enter coupon code");
    if (!user) return alert("Login required");
    dispatch(applyCoupon({ code, coupons, user }));
    setCode("");
  };

  return (
    <div className="mt-3 flex gap-2">
      <input
        type="text"
        placeholder="Enter coupon code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 p-2 border rounded"
      />
      <button
        onClick={handleApply}
        className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
      >
        Apply
      </button>
    </div>
  );
}
