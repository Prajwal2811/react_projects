import { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct, updateProduct } from "../api/api";

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: "", category: "", stock: 0, price: 0 });
  const [editProductId, setEditProductId] = useState(null);
  const [editProduct, setEditProduct] = useState({});

  const fetchProducts = () => {
    getProducts().then(res => setProducts(res.data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async () => {
    if (!newProduct.name || !newProduct.category) return alert("Fill all fields");
    await addProduct(newProduct);
    setNewProduct({ name: "", category: "", stock: 0, price: 0 });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditProductId(product.id);
    setEditProduct({ ...product });
  };

  const handleUpdate = async () => {
    await updateProduct(editProductId, editProduct);
    setEditProductId(null);
    setEditProduct({});
    fetchProducts();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Inventory</h1>

      {/* Add Product Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">Add Product</h2>
        <div className="flex flex-wrap gap-2 items-center">
          <input
            type="text"
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="border p-2 rounded flex-1"
          />
          <input
            type="text"
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
            className="border p-2 rounded flex-1"
          />
          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
            className="border p-2 rounded w-24"
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            className="border p-2 rounded w-24"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white p-4 rounded shadow overflow-x-auto">
        <h2 className="text-xl font-semibold mb-2">Product List</h2>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Name</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Stock</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="border p-2">
                  {editProductId === p.id ? (
                    <input
                      value={editProduct.name}
                      onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })}
                      className="border p-1 rounded w-full"
                    />
                  ) : (
                    p.name
                  )}
                </td>
                <td className="border p-2">
                  {editProductId === p.id ? (
                    <input
                      value={editProduct.category}
                      onChange={(e) => setEditProduct({ ...editProduct, category: e.target.value })}
                      className="border p-1 rounded w-full"
                    />
                  ) : (
                    p.category
                  )}
                </td>
                <td className="border p-2">
                  {editProductId === p.id ? (
                    <input
                      type="number"
                      value={editProduct.stock}
                      onChange={(e) => setEditProduct({ ...editProduct, stock: e.target.value })}
                      className="border p-1 rounded w-20"
                    />
                  ) : (
                    p.stock
                  )}
                </td>
                <td className="border p-2">
                  {editProductId === p.id ? (
                    <input
                      type="number"
                      value={editProduct.price}
                      onChange={(e) => setEditProduct({ ...editProduct, price: e.target.value })}
                      className="border p-1 rounded w-20"
                    />
                  ) : (
                    `$${p.price}`
                  )}
                </td>
                <td className="border p-2 flex gap-2">
                  {editProductId === p.id ? (
                    <>
                      <button
                        onClick={handleUpdate}
                        className="bg-green-600 text-white p-1 rounded hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditProductId(null)}
                        className="bg-gray-400 text-white p-1 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(p)}
                        className="bg-yellow-400 text-white p-1 rounded hover:bg-yellow-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-600 text-white p-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
