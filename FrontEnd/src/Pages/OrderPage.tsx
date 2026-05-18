import { useEffect, useState } from "react";
import { IOrder } from "../Types/IOrder";
import { getOrders, deleteOrder } from "../Services/OrderServices"

import OrderList from "../Component/OrderList";
import { useNavigate } from "react-router-dom";

export default function OrdersPage() {
    const [orders, setOrders] = useState<IOrder[]>([]);
    const navigate=useNavigate();

    // GET — runs automatically when page loads

    const loadOrders = async () => {
        setOrders(await getOrders());
    };

    useEffect(() => {
        loadOrders();
    }, []);

    //  DELETE — runs only when user clicks button, no need of useEffect

    const handleDelete = async (id: string) => {
        await deleteOrder(id);
        setOrders(orders.filter((ord) => ord.id !== id)); //keep all except deleted id
    };

    return (
        <div className="p-4">
            
        <button
        onClick={() => navigate("/")}
        className="px-4 py-2 bg-gray-500 text-white rounded mb-4"
      >
        Back to Home
      </button>
            <h1 className="text-2xl font-bold mb-4">Orders</h1>
            <OrderList orders={orders} onDel={handleDelete} />
        </div>
    );
}