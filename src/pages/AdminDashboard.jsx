import { useState } from "react";
import ProductForm from "../products/ProductForm";
import ProductTable from "../products/ProductTable";

export default function AdminDashboard() {
  const [editing, setEditing] = useState(null);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <h3 className="text-lg font-semibold mb-3">
            {editing ? "Edit Product" : "Add Product"}
          </h3>
          <div className="bg-white p-4 shadow rounded-lg border">
            <ProductForm editing={editing} onDone={() => setEditing(null)} />
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold mb-3">Products</h3>
          <div className="bg-white p-4 shadow rounded-lg border">
            <ProductTable onEdit={(p) => setEditing(p)} />
          </div>
        </div>
      </div>
    </div>
  );
}
