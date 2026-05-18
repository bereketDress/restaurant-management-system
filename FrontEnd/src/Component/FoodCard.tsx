
import { IFood } from "../Types/IFood";
type props = {
    food: IFood;
    onDel?: (id: string) => void;
}

export default function FoodCard({ food, onDel }: props) {
  return (
    <div className="border border-gray-200 rounded-xl p-2 m-2">
      <h3 className="font-semibold">{food.name}</h3>
      <p className="text-gray-500">{food.description}</p>
      <p className="text-green-600">${food.price}</p>

      {onDel && (
        <button
          className="mt-2 px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200"
          onClick={() => onDel(food.id)}
        >
          Delete
        </button>
      )}
    </div>
  );
}