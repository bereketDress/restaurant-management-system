
// purpose of Home.tsx:
// 1. fetch data from services
// 2. store data in state
// 3. pass data down to FoodList and OrderList
// 4. navigate to other pages via buttons

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { IFood } from "../Types/IFood";
import { IOrder } from "../Types/IOrder";

import FoodList from "../Component/FoodList";
import OrderList from "../Component/OrderList";

// services
import { getFoods } from "../Services/FoodServices";
import { getOrders } from "../Services/OrderServices";

export default function Home() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState<IFood[]>([]);
  const [orders, setOrders] = useState<IOrder[]>([]);//store data

  useEffect(() => {
    const loadData = async () => {
      try {

        const foodData = await getFoods();// from food service--fetch data
        const orderData = await getOrders();// from order service

        setFoods(foodData);
        setOrders(orderData);//save updated data into state
      } catch (err) {
        console.log(err);
  
      } 
    };

    loadData();
  }, []);
  
  return (
    <div className="border-4 m-4 p-4 border-purple-200 rounded-2xl">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-4">Restaurant Dashboard</h1>

      {/* Navigation */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => navigate("/foods")}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Foods Page
        </button>

        <button
          onClick={() => navigate("/orders")}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Orders Page
        </button>
      </div>

      {/* Foods Section  send state data to foodList*/}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Foods</h2>
        <FoodList foods={foods} />
      </div>

      {/* Orders Section: send state data to orderList */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Orders</h2>
        <OrderList orders={orders} />
      </div>
    </div>
  );
}