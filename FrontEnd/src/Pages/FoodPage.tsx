import { useEffect, useState } from "react";
import { getFoods, deleteFood } from "../Services/FoodServices";
import { IFood } from "../Types/IFood";
import FoodList from "../Component/FoodList";  // ← import FoodList
import { useNavigate } from "react-router-dom";

export default function FoodsPage() {
  const [foods, setFoods] = useState<IFood[]>([]);
  const navigate=useNavigate();

  const loadFoods = async () => {
    setFoods(await getFoods());
  };

  useEffect(() => {
    loadFoods();
  }, []);

 const handleDelete = async (id: string) => {
    await deleteFood(id);                                // delete from backend
    setFoods(foods.filter((f) => f.id !== id));         // remove from state
   };

  return (
    <div className="p-4">
        {/* Navigation */}
      <button
        onClick={() => navigate("/")}
        className="px-4 py-2 bg-gray-500 text-white rounded mb-4"
      >
        Back to Home
      </button>
      <h1 className="text-2xl font-bold mb-4">Foods</h1>
      <FoodList foods={foods} onDel={handleDelete}/> 
    </div>
  );
}