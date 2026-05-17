import { useEffect, useState } from "react";
import { IOrder } from "../Types/IOrder";
import { getOrders} from "../Services/OrderServices";
import OrderList from "../Component/OrderList";

export default function OrdersPage() {
  const [orders, setOrders] = useState<IOrder[]>([]);

  const loadOrders = async () => {
    setOrders(await getOrders());
  };

  useEffect(() => {
    loadOrders();
  }, []);


  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
}