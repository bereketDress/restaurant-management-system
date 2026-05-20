import { IFood } from "../Types/IFood";

type Props = {
  food: IFood;
  onDel?: (id: string) => void;
};

export default function FoodCard({ food, onDel }: Props) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <h2 className="text-lg font-bold">{food.name}</h2>

      <p className="text-gray-500 text-sm mt-1">
        {food.description}
      </p>

      <p className="text-green-600 font-semibold mt-2">
        ${food.price}
      </p>

      {onDel && (
        <button
          onClick={() => onDel(food.id)}
          className="m-2 p-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Delete
        </button>
      )}
    </div>
  );
}