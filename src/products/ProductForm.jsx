import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct } from "../store/productsSlice";

export default function ProductForm({ editing, onDone }) {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    name: "",
    price: 0,
    category: "General",
    description: "",
    images: [],
  });

  useEffect(() => {
    if (editing) {
      setForm({
        ...editing,
        price: Number(editing.price),
        images: editing.images || [],
      });
    } else {
      setForm({
        name: "",
        price: 0,
        category: "General",
        description: "",
        images: [],
      });
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || form.price <= 0) {
      return alert("Please enter a valid name and price.");
    }

    const dataToSave = {
      ...form,
      price: Number(form.price),
      images: form.images.map((img) => img.trim()),
    };

    if (editing) {
      dispatch(updateProduct({ id: editing.id, data: dataToSave }));
    } else {
      dispatch(addProduct(dataToSave));
    }

    onDone && onDone();

    setForm({
      name: "",
      price: 0,
      category: "General",
      description: "",
      images: [],
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-lg shadow-md border max-w-2xl mx-auto w-full space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          className="p-3 border rounded w-full"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="p-3 border rounded w-full"
          placeholder="Product Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        />
      </div>

      <input
        className="p-3 border rounded w-full"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <textarea
        className="p-3 border rounded w-full h-24 resize-none"
        placeholder="Product Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        className="p-3 border rounded w-full"
        placeholder="Image URLs (comma-separated)"
        value={form.images.join(",")}
        onChange={(e) =>
          setForm({
            ...form,
            images: e.target.value
              ? e.target.value.split(",").map((s) => s.trim())
              : [],
          })
        }
      />

      <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
        <button
          type="submit"
          className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 w-full sm:w-auto"
        >
          {editing ? "Update Product" : "Add Product"}
        </button>

        <button
          type="button"
          onClick={() => {
            setForm({
              name: "",
              price: 0,
              category: "General",
              description: "",
              images: [],
            });
            onDone && onDone();
          }}
          className="px-6 py-2 border rounded hover:bg-gray-100 w-full sm:w-auto"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
