import { useContext, useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { IOrder } from "../Types/IOrder";
import { IFood } from "../Types/IFood";
import { getOrders, addOrder, deleteOrder, changeOrder, updateOrder } from "../Services/OrderServices";
import OrderList from "../Component/OrderList";
import MyContext from "../Context/CreatContext";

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
    const value = e.target.name === "totalPrice" ? Number(e.target.value) : e.target.value;
    setNewOrder({ ...newOrder, [e.target.name]: value });
  };

  const onChangeEdit = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.name === "totalPrice" ? Number(e.target.value) : e.target.value;
    setEditOrder({ ...editOrder, [e.target.name]: value });
  };

  const onChangePatch = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setPatchOrder({ ...patchOrder, [e.target.name]: e.target.value });
  };

  const loadOrders = async () => {
    if (!token) return;
    try {
      const res = await getOrders(token);
      setOrders(res);
    } catch {
      alert("Could not load orders");
    }
  };

  useEffect(() => {
    if (token) loadOrders();
  }, [token]);

  const handleAdd = async () => {
    if (!token) return;
    try {
      await addOrder(
        {
          id: "",
          foods: [],
          userId: newOrder.userId,
          totalPrice: newOrder.totalPrice,
          status: "pending",
        },
        token
      );
      await loadOrders();
      setNewOrder({ userId: "", totalPrice: 0, status: "pending", foods: [] });
    } catch {
      alert("Could not add order");
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    try {
      await deleteOrder(id, token);
      await loadOrders();
    } catch {
      alert("Could not delete order");
    }
  };

  const handleReplace = async () => {
    if (!token) return;
    const old = orders.find(o => o.id === editOrder.id);
    if (!old) return;

    try {
      await changeOrder(
        editOrder.id,
        {
          id: editOrder.id,
          userId: editOrder.userId,
          totalPrice: editOrder.totalPrice,
          status: editOrder.status,
          foods: old.foods,
        },
        token
      );

      await loadOrders();
      setEditOrder({ id: "", userId: "", totalPrice: 0, status: "pending", foods: [] });
    } catch {
      alert("Could not replace order");
    }
  };

  const handlePatch = async () => {
    if (!token) return;
    try {
      await updateOrder(patchOrder.id, { status: patchOrder.status }, token);
      await loadOrders();
      setPatchOrder({ id: "", status: "pending" });
    } catch {
      alert("Could not update order");
    }
  };

  return (
    <div className="p-4">

      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Orders</h1>
        <button onClick={() => navigate("/")} className="border px-2 py-1">
          Home
        </button>
      </div>

      {/* Add */}
      <div className="border p-2 mb-3">
        <h2 className="font-semibold mb-2">Add Order</h2>
        <input className="border p-1 w-full mb-1" 
        placeholder="User ID" 
        name="userId" value={newOrder.userId} 
        onChange={onChangeNew} />
        <input 
        className="border p-1 w-full mb-1"
         placeholder="Total Price" 
         name="totalPrice" type="number" 
         value={newOrder.totalPrice} 
         onChange={onChangeNew} />
        <button className="border px-2 py-1" onClick={handleAdd}>Add</button>
      </div>

      {/* Edit */}
      <div className="border p-2 mb-3">
        <h2 className="font-semibold mb-2">Change Order</h2>
        <input 
        className="border p-1 w-full mb-1" 
        placeholder="Order ID" 
        name="id" 
        value={editOrder.id} 
        onChange={onChangeEdit} />
        <input 
        className="border p-1 w-full mb-1" 
        placeholder="User ID" 
        name="userId" 
        value={editOrder.userId} 
        onChange={onChangeEdit} />
        <input className="border p-1 w-full mb-1" 
        placeholder="Total Price" 
        name="totalPrice" type="number" 
        value={editOrder.totalPrice} 
        onChange={onChangeEdit} />
        <select 
        className="border p-1 w-full mb-1" 
        name="status" 
        value={editOrder.status} 
        onChange={onChangeEdit}>
          <option value="pending">pending</option>
          <option value="completed">completed</option>
          <option value="cancelled">cancelled</option>
        </select>
        <button className="border px-2 py-1" onClick={handleReplace}>Change</button>
      </div>

      {/* Patch */}
      <div className="border p-2 mb-3">
        <h2 className="font-semibold mb-2">Update Status</h2>
        <input 
        className="border p-1 w-full mb-1" 
        placeholder="Order ID" 
        name="id" 
        value={patchOrder.id} 
        onChange={onChangePatch} />
        <select className="border p-1 w-full mb-1" 
        name="status" 
        value={patchOrder.status} 
        onChange={onChangePatch}>
          <option value="pending">pending</option>
          <option value="completed">completed</option>
          <option value="cancelled">cancelled</option>
        </select>
        <button className="border px-2 py-1" onClick={handlePatch}>Update</button>
      </div>

      {/* List */}
      <h2 className="font-semibold mb-2">Orders</h2>
      <OrderList orders={orders} onDel={handleDelete} />
    </div>
  );
}
