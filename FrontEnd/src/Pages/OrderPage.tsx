import { useContext, useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { IOrder } from "../Types/IOrder";
import { IFood } from "../Types/IFood";
import { getOrders, addOrder, deleteOrder, changeOrder, updateOrder } from "../Services/OrderServices";
import OrderList from "../Component/OrderList";
import MyContext from "../Authentication/CreatContext";

export default function OrdersPage() {
  const navigate = useNavigate();
  const { token } = useContext(MyContext);

  const [orders, setOrders] = useState<IOrder[]>([]);

  const [newOrder, setNewOrder] = useState({
    userId: "",
    totalPrice: 0,
    status: "pending" as IOrder["status"],
    foods: [] as IFood[],
  });

  const [editOrder, setEditOrder] = useState({
    id: "",
    userId: "",
    totalPrice: 0,
    status: "pending" as IOrder["status"],
    foods: [] as IFood[],
  });

  const [patchOrder, setPatchOrder] = useState({
    id: "",
    status: "pending" as IOrder["status"],
  });

  const onChangeNew = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNewOrder({ ...newOrder, [e.target.name]: e.target.value });
  };

  const onChangeEdit = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditOrder({ ...editOrder, [e.target.name]: e.target.value });
  };

  const onChangePatch = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setPatchOrder({ ...patchOrder, [e.target.name]: e.target.value });
  };

  const loadOrders = async () => {
    if (!token) return;
    const res = await getOrders(token);
    setOrders(res ?? []);
  };

  useEffect(() => {
    if (token) loadOrders();
  }, [token]);

  const handleAdd = async () => {
    if (!token) return;
    await addOrder({ id: "", foods: [], userId: newOrder.userId, totalPrice: newOrder.totalPrice, status: "pending" }, token);
    setOrders(prev => [...prev, { id: "", foods: [], userId: newOrder.userId, totalPrice: newOrder.totalPrice, status: "pending" }]);
    setNewOrder({ userId: "", totalPrice: 0, status: "pending", foods: [] });
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    await deleteOrder(id, token);
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  const handleReplace = async () => {
    if (!token) return;
    const old = orders.find(o => o.id === editOrder.id);
    if (!old) return;
    await changeOrder(editOrder.id, { id: editOrder.id, userId: editOrder.userId, totalPrice: editOrder.totalPrice, status: editOrder.status, foods: old.foods }, token);
    setOrders(prev => prev.map(o => o.id === editOrder.id ? { ...o, userId: editOrder.userId, totalPrice: editOrder.totalPrice, status: editOrder.status } : o));
    setEditOrder({ id: "", userId: "", totalPrice: 0, status: "pending", foods: [] });
  };

  const handlePatch = async () => {
    if (!token) return;
    await updateOrder(patchOrder.id, { status: patchOrder.status }, token);
    setOrders(prev => prev.map(o => o.id === patchOrder.id ? { ...o, status: patchOrder.status } : o));
    setPatchOrder({ id: "", status: "pending" });
  };

  return (
    <div className="p-4 space-y-6">

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Order Management</h1>
        <button
          onClick={() => navigate("/")}
          className="border px-3 py-1 rounded"
        >
          Home
        </button>
      </div>

    
      <div className="space-y-2 border p-3 rounded">
        <h2 className="font-semibold">Add Order</h2>

        <input
          className="border p-2 w-full"
          placeholder="User ID"
          name="userId"
          value={newOrder.userId}
          onChange={onChangeNew}
        />

        <input
          className="border p-2 w-full"
          placeholder="Total Price"
          name="totalPrice"
          type="number"
          value={newOrder.totalPrice}
          onChange={onChangeNew}
        />

        <button 
        className="bg-black text-white px-4 py-1 rounded" 
        onClick={handleAdd}>
          Add
        </button>
      </div>

     
      <div className="space-y-2 border p-3 rounded">
        <h2 className="font-semibold">Change Order</h2>

        <input className="border p-2 w-full"
          placeholder="Order ID"
          name="id"
          value={editOrder.id}
          onChange={onChangeEdit} />
        <input 
        className="border p-2 w-full"
        placeholder="User ID"
        name="userId" 
           value={editOrder.userId} 
           onChange={onChangeEdit} />
        <input 
        className="border p-2 w-full" 
        placeholder="Total Price" 
        name="totalPrice" 
        type="number" 
        value={editOrder.totalPrice} 
        onChange={onChangeEdit} />

        <select className="border p-2 w-full" 
        name="status" 
        value={editOrder.status} 
        onChange={onChangeEdit}>
          <option value="pending">pending</option>
          <option value="completed">completed</option>
          <option value="cancelled">cancelled</option>
        </select>

        <button 
        className="bg-blue-600 text-white px-4 py-1 rounded" 
        onClick={handleReplace}>
          Change
        </button>
      </div>

     
      <div className="space-y-2 border p-3 rounded">
        <h2 className="font-semibold">Update Status</h2>

        <input className="border p-2 w-full" 
        placeholder="Order ID" 
        name="id" 
        value={patchOrder.id} 
        onChange={onChangePatch} />

        <select 
        className="border p-2 w-full" 
        name="status" 
        value={patchOrder.status} 
        onChange={onChangePatch}>
          <option value="pending">pending</option>
          <option value="completed">completed</option>
          <option value="cancelled">cancelled</option>
        </select>

        <button className="bg-green-600 text-white px-4 py-1 rounded" 
        onClick={handlePatch}>
          Update
        </button>
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Orders</h2>
        <OrderList orders={orders} onDel={handleDelete} />
      </div>

    </div>
  )};