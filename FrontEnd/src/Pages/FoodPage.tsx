import { useContext, useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { IFood } from "../Types/IFood";
import {getFoods, addFood, deleteFood, changeFood, updateFood} from "../Services/FoodServices";
import FoodList from "../Component/FoodList";
import MyContext from "../Authentication/CreatContext";


export default function FoodsPage() {
  const navigate = useNavigate();
  const { token } = useContext(MyContext);

  const [foods, setFoods] = useState<IFood[]>([]);

  const [newFood, setNewFood] = useState<IFood>({
    id: "",
    name: "",
    price: 0,
    description: "",
  });
  const [editFood, setEditFood] = useState<IFood>({
    id: "",
    name: "",
    price: 0,
    description: "",
  });
  const [patchFood, setPatchFood] = useState({ id: "", price: 0 });

  const input = "border p-2 rounded w-full mb-2";
  
  const onChangeNew = (e: ChangeEvent<HTMLInputElement>) => {
    setNewFood({ ...newFood, [e.target.name]: e.target.value });
  };
  const onChangeEdit = (e: ChangeEvent<HTMLInputElement>) => {
    setEditFood({ ...editFood, [e.target.name]: e.target.value });
  };
  const onChangePatch = (e: ChangeEvent<HTMLInputElement>) => {
    setPatchFood({ ...patchFood, [e.target.name]: e.target.value });
  };

  useEffect(() => {
  async function loadFoods() {
    try {
      if (!token) return;
      const data = await getFoods(token);
      setFoods(data ?? []);
    } catch (error) {
      console.log(error);
    }
  }

  if (token) loadFoods();
}, [token]);


const handleAdd = async () => {
  try {
    if (!token) return;
    await addFood(newFood, token);
    setFoods(prev => [...prev, newFood]);
    setNewFood({ id: "", name: "", price: 0, description: "" });
  } catch (error) {
    console.log(error);
  }
};

const handleDelete = async (id: string) => {
  try {
    if (!token) return;
    await deleteFood(id, token);
    setFoods(prev => prev.filter(f => f.id !== id)); 
  } catch (error) {
    console.log(error);
  }
};

const handleReplace = async () => {
  try {
    if (!token) return;
    await changeFood(editFood.id, editFood, token);
    setFoods(prev => prev.map(f => f.id === editFood.id ? editFood : f)); 
    setEditFood({ id: "", name: "", price: 0, description: "" });
  } catch (error) {
    console.log(error);
  }
};


const handlePatch = async () => {
  try {
    if (!token) return;
    await updateFood(patchFood.id, { price: patchFood.price }, token);
    setFoods(prev => prev.map(f => f.id === patchFood.id ? { ...f, price: patchFood.price } : f)); 
    setPatchFood({ id: "", price: 0 });
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="p-4 max-w-2xl mx-auto">
      
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Food Management</h1>
        <button
          onClick={() => navigate("/")}
          className="border px-3 py-1 rounded"
        >
          Home
        </button>
      </div>

    
      <div className="border p-3 rounded mb-4">
        <h2 className="font-medium mb-2">Add Food</h2>
        <input
          className={input}
          placeholder="Food name"
          name="name"
          value={newFood.name}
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
        <button onClick={handleAdd} 
        className="border px-3 py-1 rounded">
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
        <button onClick={handleReplace} 
        className="border px-3 py-1 rounded">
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
        onClick={handlePatch} 
        className="border px-3 py-1 rounded">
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
