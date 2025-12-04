import { useSelector, useDispatch } from "react-redux";
import { deleteProduct } from "../store/productsSlice";

export default function ProductTable({ onEdit }) {
  const products = useSelector((s) => s.products.items || []);
  const dispatch = useDispatch();

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border">
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="py-3 px-2 text-left whitespace-nowrap">Name</th>
              <th className="px-2 text-left whitespace-nowrap">Category</th>
              <th className="px-2 text-left whitespace-nowrap">Price</th>
              <th className="px-2 text-center whitespace-nowrap">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b hover:bg-gray-50 transition-all"
              >
                <td className="py-3 px-2 font-medium">{p.name}</td>
                <td className="px-2 text-gray-600">{p.category}</td>
                <td className="px-2 font-semibold">₹ {p.price}</td>

                <td className="px-2 text-center space-x-2">
                  <button
                    onClick={() => onEdit(p)}
                    className="px-3 py-1 rounded bg-blue-800 text-white text-sm hover:bg-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm("Delete this product?"))
                        dispatch(deleteProduct(p.id));
                    }}
                    className="px-3 py-1 rounded bg-black text-white text-sm hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {!products.length && (
              <tr>
                <td colSpan="4" className="py-6 text-center text-gray-500">
                  No products available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
