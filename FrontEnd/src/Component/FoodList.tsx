import { IFood } from "../Types/IFood";
import FoodCard from "./FoodCard";


type Props = {
  foods: IFood[];
  onDel?: (id: string) => void;  // ← has ?
};

export default function FoodList({ foods, onDel }: Props) {  // onDel received
  return (
    <div className="flex flex-wrap gap-3">
      {foods.map((fd) => (
        <FoodCard key={fd.id} food={fd} onDel={onDel} />  //  onDel passed
      ))}
    </div>
  );
}