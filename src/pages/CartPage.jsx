import { useSelector, useDispatch } from "react-redux";
import {
  setQty,
  removeFromCart,
  clearCart,
  removeCoupon,
} from "../store/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import CouponInput from "../components/CouponInput";

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const items = cart.items || [];
  const coupon = cart.coupon;

  const subtotal = items.reduce(
    (sum, i) => sum + (i.product.price || 0) * (i.qty || 0),
    0
  );

  let discount = 0;
  if (coupon) {
    if (coupon.type === "percent") discount = (subtotal * coupon.value) / 100;
    else if (coupon.type === "flat") discount = coupon.value;
  }

  const tax = subtotal * 0.18;
  const totalPayable = subtotal + tax - discount;

  if (!items.length) {
    return (
      <div className="flex flex-col items-center mt-24 text-center px-4">
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="text-gray-600 mt-2">
          Go to{" "}
          <Link to="/products" className="text-blue-500 underline">
            Products
          </Link>{" "}
          to add items.
        </p>
      </div>
    );
  }

  const handleQtyChange = (id, qty) => {
    if (qty < 1) return;
    dispatch(setQty({ id, qty }));
  };
  const handleRemove = (id) => dispatch(removeFromCart(id));
  const handleClear = () => dispatch(clearCart());
  const handleRemoveCoupon = () => dispatch(removeCoupon());

  return (
    <div className="max-w-5xl mx-auto mt-8 px-4 pb-10">
      <div className="space-y-4 pb-2">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm border"
          >
            <div className="flex items-start gap-4 w-full sm:w-1/3">
              <div className="w-20 h-20 rounded overflow-hidden flex items-center justify-center bg-gray-100 flex-shrink-0">
                {item.product.images?.[0] ? (
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">No Image</span>
                )}
              </div>

              <div className="flex flex-col justify-center">
                <h3 className="font-semibold text-lg leading-tight">
                  {item.product.name}
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  ₹ {item.product.price}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => handleQtyChange(item.product.id, item.qty - 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                –
              </button>
              <span className="font-medium">{item.qty}</span>
              <button
                onClick={() => handleQtyChange(item.product.id, item.qty + 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
              >
                +
              </button>
            </div>

            <div className="flex flex-col items-center sm:items-end text-center sm:text-right w-full sm:w-auto">
              <p className="font-semibold text-lg mb-1">
                ₹ {(item.product.price * item.qty).toFixed(2)}
              </p>
              <button
                onClick={() => handleRemove(item.product.id)}
                className="text-red-500 hover:underline text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        {coupon ? (
          <div className="flex justify-between items-center bg-green-100 p-4 rounded">
            <span>
              Coupon <strong>{coupon.code}</strong> applied: –₹{" "}
              {discount.toFixed(2)}
            </span>
            <button
              onClick={handleRemoveCoupon}
              className="text-red-500 hover:underline text-sm"
            >
              Remove
            </button>
          </div>
        ) : (
          <CouponInput subtotal={subtotal} />
        )}
      </div>

      <div className="mt-8 bg-white p-5 rounded-lg shadow-md max-w-md ml-auto border">
        <h3 className="text-xl font-semibold mb-3 text-center">
          Order Summary
        </h3>

        <div className="flex justify-between mb-2 text-gray-700">
          <span>Subtotal</span>
          <span>₹ {subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2 text-gray-700">
          <span>Tax (GST 18%)</span>
          <span>₹ {tax.toFixed(2)}</span>
        </div>

        {coupon && (
          <div className="flex justify-between mb-2 text-gray-700">
            <span>Discount</span>
            <span>-₹ {discount.toFixed(2)}</span>
          </div>
        )}

        <hr className="my-3" />

        <div className="flex justify-between font-bold text-xl mb-3">
          <span>Total</span>
          <span>₹ {totalPayable.toFixed(2)}</span>
        </div>

        <button
          onClick={() => navigate("/checkout")}
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 mt-2"
        >
          Proceed to Checkout
        </button>

        <button
          onClick={handleClear}
          className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 mt-3"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}
