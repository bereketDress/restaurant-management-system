import { useEffect, useState } from "react";
import { getFoods } from "../Services/FoodServices";
import { IFood } from "../Types/IFood";
import FoodList from "../Component/FoodList";  

export default function FoodsPage() {
  const [foods, setFoods] = useState<IFood[]>([]);

  const loadFoods = async () => {
    setFoods(await getFoods());
  };

  useEffect(() => {
    loadFoods();
  }, []);


  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Foods</h1>
      <FoodList foods={foods} />  
    </div>
  );
}