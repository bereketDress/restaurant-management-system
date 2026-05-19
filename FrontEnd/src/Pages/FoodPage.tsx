import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IFood } from "../Types/IFood";
import {getFoods, addFood, deleteFood, changeFood, updateFood,} from "../Services/FoodServices";
import FoodList from "../Component/FoodList";

export default function FoodsPage() {
  const navigate = useNavigate();
  const [foods, setFoods] = useState<IFood[]>([]);

  // POST: no need of type description & id is auto-generated in backend for post
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState(0);

  // PUT
  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState(0);
  const [editDescription, setEditDescription] = useState(""); 

  // PATCH
  const [patchId, setPatchId] = useState("");
  const [patchPrice, setPatchPrice] = useState(0);

  const input = "border p-2 rounded w-full mb-2";

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    const data = await getFoods();
    setFoods(data ?? []);
  };

  // POST
  const handleAdd = async () => {
    const added = await addFood({
      id: "",
      name: newName,
      price: newPrice,
      description: "",//use backend
    });

    if (added) {
      setFoods((prev) => [...prev, added]);
      setNewName("");
      setNewPrice(0);
    }
  };

  // DELETE
  const handleDelete = async (id: string) => {
    await deleteFood(id);//delete from backend
    setFoods((prev) => prev.filter((f) => f.id !== id));// delete from frontend
  };

  // PUT
  const handleReplace = async () => {
    const updated = await changeFood(editId, {
      id: editId,
      name: editName,
      price: editPrice,
      description: editDescription, 
    });

    if (updated) {
      setFoods((prev) =>
        prev.map((f) => (f.id === editId ? updated : f))
      );

      setEditId("");
      setEditName("");
      setEditPrice(0);
      setEditDescription(""); 
    }
  };

  // PATCH
  const handlePatch = async () => {
    const patched = await updateFood(patchId, { price: patchPrice,});

    if (patched) {
      setFoods((prev) =>
        prev.map((f) => (f.id === patchId ? patched : f))
      );

      setPatchId("");
      setPatchPrice(0);
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">
          Food Management
        </h1>

        <button
          onClick={() => navigate("/")}
          className="border px-3 py-1 rounded"
        >
          Home
        </button>
      </div>

      {/* ADD */}
      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">Add Food</h2>

        <input
          className={input}
          placeholder="Food name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />

        <input
          className={input}
          placeholder="Price"
          type="number"
          value={newPrice}
          onChange={(e) =>
            setNewPrice(Number(e.target.value))
          }
        />

        <button
          onClick={handleAdd}
          className="border px-3 py-1 rounded"
        >
          Add
        </button>
      </div>

      {/* PUT */}
      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">
          change food
        </h2>

        <input
          className={input}
          placeholder="Food ID"
          value={editId}
          onChange={(e) => setEditId(e.target.value)}
        />

        <input
          className={input}
          placeholder="New name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
        />

        <input
          className={input}
          placeholder="New price"
          type="number"
          value={editPrice}
          onChange={(e) =>
            setEditPrice(Number(e.target.value))
          }
        />
        <input
          className={input}
          placeholder="New description"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
        />

        <button
          onClick={handleReplace}
          className="border px-3 py-1 rounded"
        >
          change
        </button>
      </div>

      {/* PATCH */}
      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">
          Update Price
        </h2>

        <input
          className={input}
          placeholder="Food ID"
          value={patchId}
          onChange={(e) => setPatchId(e.target.value)}
        />

        <input
          className={input}
          placeholder="New price"
          type="number"
          value={patchPrice}
          onChange={(e) =>
            setPatchPrice(Number(e.target.value))
          }
        />

        <button
          onClick={handlePatch}
          className="border px-3 py-1 rounded"
        >
          modify
        </button>
      </div>

      {/* LIST */}
      <div className="border p-3 rounded">
        <h2 className="font-medium mb-2">Foods</h2>
        <FoodList foods={foods} onDel={handleDelete} />
      </div>
    </div>
  );
}
