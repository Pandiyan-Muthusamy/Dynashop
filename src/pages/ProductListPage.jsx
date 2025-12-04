import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import Loader from "../components/Loader";

export default function ProductListPage() {
  const dispatch = useDispatch();
  const { items: products, loading } = useSelector((s) => s.products);
  const { adding } = useSelector((s) => s.cart);

  const handleAdd = (product) => {
    dispatch(addToCart({ product, qty: 1 }));
    alert(`${product.name} added to cart`);
  };

  if (loading) return <Loader />;
  if (!products?.length)
    return (
      <div className="bg-white p-6 rounded shadow text-center w-full max-w-lg mx-auto">
        <h3 className="text-lg font-semibold">No products available</h3>
        <p className="text-sm text-gray-600 mt-2">
          Admin can add products from the Admin Dashboard.
        </p>
      </div>
    );

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded shadow hover:shadow-lg transition flex flex-col"
          >
            <div className="h-40 bg-gray-100 mb-3 flex items-center justify-center rounded">
              {p.images?.[0] ? (
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="object-contain h-full w-full"
                />
              ) : (
                <div className="text-gray-400 text-sm">No image</div>
              )}
            </div>
            <h4 className="font-semibold text-lg truncate">{p.name}</h4>
            <p className="text-sm text-gray-700 mt-1 flex-1 line-clamp-2">
              {p.description}
            </p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-lg font-semibold">₹ {p.price}</span>
              <button
                onClick={() => handleAdd(p)}
                className="px-3 py-1 bg-black text-white rounded hover:bg-gray-800 transition disabled:opacity-50"
                disabled={adding}
              >
                {adding ? "Adding..." : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
