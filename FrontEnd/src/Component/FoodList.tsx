import { IFood } from "../Types/IFood";
import FoodCard from "./FoodCard";

type Props = {
    foods: IFood[];
};


export default function FoodList({ foods }:Props) {
  return (
    <div>
      {foods.map((fd) => (
        <FoodCard key={fd.id} food={fd} /> 
        /*send data from foodList to foodcard via foodcard propName food)*/
      ))}
    </div>
  );
}