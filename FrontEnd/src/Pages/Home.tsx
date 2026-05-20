import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IFood } from "../Types/IFood";
import { IOrder } from "../Types/IOrder";
import { getFoods } from "../Services/FoodServices";
import { getOrders } from "../Services/OrderServices";
import LS_USER_KEY from "../Services/Constant";
import MyContext from "../Authentication/CreatContext";

export default function Home() {
  const navigate = useNavigate();
  const { token, setToken, setAuthenticated } = useContext(MyContext);

  const [foods, setFoods] = useState<IFood[]>([]);
  const [orders, setOrders] = useState<IOrder[]>([]);

  useEffect(() => {
    const loadData = async () => {
      if (!token) return;
      const foodData = await getFoods(token);
      const orderData = await getOrders(token);
      setFoods(foodData ?? []);
      setOrders(orderData ?? []);
    };

    loadData();
  }, [token]); // 

  const handleLogout = () => {
    setToken("");
    setAuthenticated(false);
    localStorage.removeItem(LS_USER_KEY);
    navigate("/login");
  };

  return (
    <div className="p-6">


      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold">Restaurant Dashboard</h1>
        <button 
        onClick={handleLogout} 
        className="px-4 py-2 border rounded">
          Logout
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <button onClick={() => navigate("/foods")} 
        className="px-6 py-3 bg-blue-500 text-white rounded">
          Food Management
        </button>
        <button onClick={() => navigate("/orders")} 
        className="px-6 py-3 bg-green-500 text-white rounded">
          Order Management
        </button>
      </div>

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