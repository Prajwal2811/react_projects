import { useEffect, useState } from "react";
import { getSales, addSale, deleteProduct as deleteSale } from "../api/api";

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [newSale, setNewSale] = useState({ product: "", quantity: 0, total: 0, date: "" });

  const fetchSales = () => {
    getSales().then(res => setSales(res.data));
  };

  useEffect(() => {
    fetchSales();
  }, []);

  const handleAdd = async () => {
    if (!newSale.product || !newSale.quantity || !newSale.total || !newSale.date)
      return alert("Fill all fields");
    await addSale(newSale);
    setNewSale({ product: "", quantity: 0, total: 0, date: "" });
    fetchSales();
  };

  const handleDelete = async (id) => {
    await deleteSale(id);
    fetchSales();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Sales</h1>

      {/* Add Sale Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">Add Sale</h2>
        <div className="flex flex-wrap gap-2 items-center">
          <input
            type="text"
            placeholder="Product"
            value={newSale.product}
            onChange={(e) => setNewSale({ ...newSale, product: e.target.value })}
            className="border p-2 rounded flex-1"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={newSale.quantity}
            onChange={(e) => setNewSale({ ...newSale, quantity: e.target.value })}
            className="border p-2 rounded w-24"
          />
          <input
            type="number"
            placeholder="Total"
            value={newSale.total}
            onChange={(e) => setNewSale({ ...newSale, total: e.target.value })}
            className="border p-2 rounded w-24"
          />
          <input
            type="date"
            value={newSale.date}
            onChange={(e) => setNewSale({ ...newSale, date: e.target.value })}
            className="border p-2 rounded"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-white p-4 rounded shadow overflow-x-auto">
        <h2 className="text-xl font-semibold mb-2">Sales List</h2>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Product</th>
              <th className="border p-2">Quantity</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="border p-2">{s.product}</td>
                <td className="border p-2">{s.quantity}</td>
                <td className="border p-2">${s.total}</td>
                <td className="border p-2">{s.date}</td>
                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="bg-red-600 text-white p-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Sales;
