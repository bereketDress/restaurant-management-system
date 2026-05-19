import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { IFood } from "../Types/IFood";
import { IOrder } from "../Types/IOrder";

import { getFoods } from "../Services/FoodServices";
import { getOrders } from "../Services/OrderServices";

export default function Home() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState<IFood[]>([]);
  const [orders, setOrders] = useState<IOrder[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const foodData = await getFoods();
      const orderData = await getOrders();

      setFoods(foodData ?? []);
      setOrders(orderData ?? []);
    };

    loadData();
  }, []);

  

  return (
    <div className="p-6">
      {/* HEADER + LOGOUT */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold">Restaurant Dashboard</h1>

      </div>

      {/* NAVIGATION */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => navigate("/foods")}
          className="px-6 py-3 bg-blue-500 text-white rounded"
        >
          Food Management
        </button>

        <button
          onClick={() => navigate("/orders")}
          className="px-6 py-3 bg-green-500 text-white rounded"
        >
          Order Management
        </button>
      </div>

      {/* DASHBOARD SUMMARY */}
      <div className="grid grid-cols-2 gap-6">

        <div className="border p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-2">Foods</h2>
          <p>Total Foods: {foods.length}</p>

        </div>

        <div className="border p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-2">Orders</h2>
          <p>Total Orders: {orders.length}</p>

        </div>

      </div>
    </div>
  );
}
