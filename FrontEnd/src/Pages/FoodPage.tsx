import { useContext, useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { IFood } from "../Types/IFood";
import {
  getFoods,
  addFood,
  deleteFood,
  changeFood,
  updateFood,
} from "../Services/FoodServices";
import FoodList from "../Component/FoodList";
import MyContext from "../Context/CreatContext";

export default function FoodsPage() {
  const navigate = useNavigate();
  const { token } = useContext(MyContext);

  const [foods, setFoods] = useState<IFood[]>([]);
  const [newFood, setNewFood] = useState<IFood>({id: "", name: "", price: 0, description: "",
  });
  const [editFood, setEditFood] = useState<IFood>({id: "", name: "", price: 0, description: "",
  });
  const [patchFood, setPatchFood] = useState({ id: "", price: 0 });

  const input = "border p-2 rounded w-full mb-2";

  const onChangeNew = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.name === "price" ? Number(e.target.value) : e.target.value;
    setNewFood({ ...newFood, [e.target.name]: value });
  };
  const onChangeEdit = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.name === "price" ? Number(e.target.value) : e.target.value;
    setEditFood({ ...editFood, [e.target.name]: value });
  };
  const onChangePatch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.name === "price" ? Number(e.target.value) : e.target.value;
    setPatchFood({ ...patchFood, [e.target.name]: value });
  };

  const loadFoods = async () => {
    if (!token) return;
    try {
      const data = await getFoods(token);
      setFoods(data);
    } catch (error) {
      alert("Could not load foods");
    }
  };

  useEffect(() => {
    if (token) loadFoods();
  }, [token]);

  const handleAdd = async () => {
    if (!token) return;
    try {
      await addFood(newFood, token);
      alert("Food added!");
      await loadFoods();
      setNewFood({ id: "", name: "", price: 0, description: "" });
    } catch (error) {
      alert("Could not add food");
    }
  };

  const handleDelete = async (id: string) => {
    if (!token) return;
    try {
      await deleteFood(id, token);
      alert("Food deleted!");
      await loadFoods(); //
    } catch (error) {
      alert("Could not delete food");
    }
  };

  const handleReplace = async () => {
    if (!token) return;
    try {
      await changeFood(editFood.id, editFood, token);
      alert("Food replaced!");
      await loadFoods();
      setEditFood({ id: "", name: "", price: 0, description: "" });
    } catch (error) {
      alert("Could not replace food");
    }
  };

  const handlePatch = async () => {
    if (!token) return;
    try {
      await updateFood(patchFood.id, { price: patchFood.price }, token);
      alert("Food updated!");
      await loadFoods();
      setPatchFood({ id: "", price: 0 });
    } catch (error) {
      alert("Could not update food");
    }
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Food Management</h1>
        <button
          className="border px-3 py-1 rounded"
          onClick={() => navigate("/")}
        >
          Home
        </button>
      </div>

      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">Add Food</h2>
         <input
          className={input}
          placeholder="Food ID"
          name="id"
          value={newFood.id}
          onChange={onChangeNew}
        />
        <input
          className={input}
          placeholder="Food name"
          name="name"
          value={newFood.name}
          onChange={onChangeNew}
        />
         <input
          className={input}
          placeholder="enter description"
          name="description"
          value={newFood.description}
          onChange={onChangeNew}
        />
        <input
          className={input}
          placeholder="Price"
          type="number"
          name="price"
          value={newFood.price}
          onChange={onChangeNew}
        />
        <button className="border px-3 py-1 rounded" 
        onClick={handleAdd}>
          Add
        </button>
      </div>

      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">Change Food</h2>
        <input
          className={input}
          placeholder="Food ID"
          name="id"
          value={editFood.id}
          onChange={onChangeEdit}
        />
        <input
          className={input}
          placeholder="New name"
          name="name"
          value={editFood.name}
          onChange={onChangeEdit}
        />
        <input
          className={input}
          placeholder="New price"
          type="number"
          name="price"
          value={editFood.price}
          onChange={onChangeEdit}
        />
        <input
          className={input}
          placeholder="New description"
          name="description"
          value={editFood.description}
          onChange={onChangeEdit}
        />
        <button 
        className="border px-3 py-1 rounded"
        onClick={handleReplace} 
        >
          Change
        </button>
      </div>

      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">Update Price</h2>
        <input
          className={input}
          placeholder="Food ID"
          name="id"
          value={patchFood.id}
          onChange={onChangePatch}
        />
        <input
          className={input}
          placeholder="New price"
          name="price"
          value={patchFood.price}
          onChange={onChangePatch}
          type="number"
        />
        <button 
        className="border px-3 py-1 rounded" 
        onClick={handlePatch}>
          Modify
        </button>
      </div>

      <div className="border p-3 rounded">
        <h2 className="font-medium mb-2">Foods</h2>
        <FoodList foods={foods} onDel={handleDelete} />
      </div>
    </div>
  );
}
