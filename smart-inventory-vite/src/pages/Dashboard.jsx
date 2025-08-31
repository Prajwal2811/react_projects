import { useEffect, useState } from "react";
import { getProducts, getSales } from "../api/api";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const productsData = await getProducts();
      const salesData = await getSales();
      setProducts(productsData);
      setSales(salesData);
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Total Products</h2>
          <p className="text-3xl">{products.length}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Total Sales</h2>
          <p className="text-3xl">{sales.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
