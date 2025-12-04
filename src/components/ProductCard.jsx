export default function ProductCard({ product, onAdd }) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-col">
      <div className="h-40 bg-gray-100 mb-3 flex items-center justify-center">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="object-contain h-full"
          />
        ) : (
          <div className="text-gray-400">No image</div>
        )}
      </div>
      <h4 className="font-semibold">{product.name}</h4>
      <p className="text-sm text-gray-600 flex-1">{product.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <div className="font-semibold">₹ {product.price}</div>
        <button
          onClick={() => onAdd(product)}
          className="px-3 py-1 bg-black text-white rounded"
        >
          Add
        </button>
      </div>
    </div>
  );
}
