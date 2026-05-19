import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IOrder } from "../Types/IOrder";
import { getOrders, addOrder, deleteOrder, changeOrder, updateOrder, } from "../Services/OrderServices";
import OrderList from "../Component/OrderList";

export default function OrdersPage() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState<IOrder[]>([]);

  const [userId, setUserId] = useState("");
  const [totalPrice, setTotalPrice] = useState(0);

  const [editId, setEditId] = useState("");
  const [editStatus, setEditStatus] = useState<IOrder["status"]>("pending");

  const [patchId, setPatchId] = useState("");
  const [patchStatus, setPatchStatus] = useState<IOrder["status"]>("pending");

  const loadOrders = async () => {
    const res= await getOrders();
    setOrders(res?? []);
  };
  useEffect(() => {
    loadOrders();
  }, []);

  const handleAdd = async () => {
    const added = await addOrder({
      id: "",
      foods: [],
      userId,
      totalPrice,
      status: "pending",
    });

    if (added) {
      setOrders((prev) => [...prev, added]);
      setUserId("");
      setTotalPrice(0);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteOrder(id);
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const handleReplace = async () => {
    const old = orders.find((o) => o.id === editId);
    if (!old) return;

    const result = await changeOrder(editId, {...old, status: editStatus,});

    if (result) {
      setOrders((prev) =>
        prev.map((o) => (o.id === editId ? result : o))
      );
    }
  };

  const handlePatch = async () => {
    const result = await updateOrder(patchId, { status: patchStatus,});

    if (result) {
      setOrders((prev) =>
        prev.map((o) => (o.id === patchId ? result : o))
      );
    }
  };

  return (
    <div className="p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">
          Order Management
        </h1>

        <button
          onClick={() => navigate("/")}
          className="border px-3 py-1 rounded"
        >
          Home
        </button>
      </div>

      {/* ADD ORDER */}
      <div className="border p-3 mb-4 rounded">
        <h2 className="font-medium mb-2">Add Order</h2>

        <input
          className="border p-1 mr-2"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <input
          className="border p-1 mr-2"
          placeholder="Total Price"
          type="number"
          value={totalPrice}
          onChange={(e) =>
            setTotalPrice(Number(e.target.value))
          }
        />

        <button
          onClick={handleAdd}
          className="border px-2 py-1"
        >
          Add
        </button>
      </div>

      {/* PUT  */}
      <div className="border p-3 mb-4 rounded">
        <h2 className="font-medium mb-2">
          change order
        </h2>

        <input
          className="border p-1 mr-2"
          placeholder="Order ID"
          value={editId}
          onChange={(e) => setEditId(e.target.value)}
        />

        <select
          className="border p-1 mr-2"
          value={editStatus}
          onChange={(e) =>
            setEditStatus(
              e.target.value as IOrder["status"]
            )
          }
        >
          <option value="pending">pending</option>
          <option value="completed">completed</option>
          <option value="cancelled">cancelled</option>
        </select>

        <button
          onClick={handleReplace}
          className="border px-2 py-1"
        >
          change
        </button>
      </div>

      {/* PATCH */}
      <div className="border p-3 mb-4 rounded">
        <h2 className="font-medium mb-2">
          update Order
        </h2>

        <input
          className="border p-1 mr-2"
          placeholder="Order ID"
          value={patchId}
          onChange={(e) => setPatchId(e.target.value)}
        />

        <select
          className="border p-1 mr-2"
          value={patchStatus}
          onChange={(e) =>
            setPatchStatus(e.target.value as IOrder["status"] )
          }
        >
          <option value="pending">pending</option>
          <option value="completed">completed</option>
          <option value="cancelled">cancelled</option>
        </select>

        <button
          onClick={handlePatch}
          className="border px-2 py-1"
        >
         update
        </button>
      </div>

      {/* LIST */}
      <div className="border p-3 rounded">
        <h2 className="font-medium mb-2">Orders</h2>

        <OrderList orders={orders} onDel={handleDelete}
        />
      </div>
    </div>
  );
}