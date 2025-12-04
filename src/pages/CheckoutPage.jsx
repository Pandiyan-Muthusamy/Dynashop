import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../store/cartSlice";
import { Link } from "react-router-dom";

export default function CheckoutPage() {
  const cart = useSelector((s) => s.cart);
  const dispatch = useDispatch();

  const subtotal = cart.items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const tax = subtotal * 0.18;
  let discount = 0;
  if (cart.coupon)
    discount =
      cart.coupon.type === "percent"
        ? subtotal * (cart.coupon.value / 100)
        : cart.coupon.value;
  const total = subtotal + tax - discount;

  const handlePlaceOrder = () => {
    const orders = JSON.parse(localStorage.getItem("ecom_orders_v1") || "[]");
    const order = {
      id: Math.random().toString(36).slice(2),
      items: cart.items,
      subtotal,
      tax,
      discount,
      total,
      createdAt: Date.now(),
    };
    orders.push(order);
    localStorage.setItem("ecom_orders_v1", JSON.stringify(orders));
    dispatch(clearCart());
    alert("Order placed. Invoice stored locally.");
  };

  if (cart.items.length === 0) {
    return (
      <div className="bg-white p-6 rounded shadow text-center">
        <h3 className="text-lg font-semibold">Your cart is empty</h3>
        Go to{" "}
        <Link to="/products" className="text-blue-500 underline">
          Products
        </Link>{" "}
        to add items.
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Checkout</h3>
      {cart.items.map((i) => (
        <div key={i.product.id} className="flex justify-between border-b py-2">
          <div>
            <div className="font-semibold">{i.product.name}</div>
            <div className="text-sm">Qty: {i.qty}</div>
          </div>
          <div>₹ {i.product.price * i.qty}</div>
        </div>
      ))}
      <div className="mt-3 space-y-1">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹ {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax</span>
          <span>₹ {tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Discount</span>
          <span>- ₹ {discount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>₹ {total.toFixed(2)}</span>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button
          onClick={handlePlaceOrder}
          className="flex-1 bg-black text-white p-2 rounded"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
