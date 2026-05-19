import { IFood } from "../Types/IFood";

type props = {
  food: IFood;
  onDel?: (id: string) => void;
};

export default function FoodCard({ food, onDel }: props) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 m-2 shadow-sm hover:shadow-md transition flex flex-col gap-2">
      
      {/* Header */}
      <h3 className="text-lg font-semibold text-gray-800">
        {food.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed">
        {food.description}
      </p>

      {/* Price */}
      <div className="mt-1">
        <span className="text-green-600 font-semibold text-base">
          ${food.price}
        </span>
      </div>

      {/* Footer / Actions */}
      {onDel && (
        <div className="mt-auto pt-3 flex justify-end">
          <button
            className="px-3 py-1 text-sm bg-red-100 text-red-600 rounded-md hover:bg-red-200 transition"
            onClick={() => onDel(food.id)}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}