import { IFood } from "../Types/IFood";
type props = {
    food: IFood;
}

export default function FoodCard({ food }:props) {
    return (
        <div id={food.id}>
            <h3>food name:{food.name}</h3>
            <p>discription:{food.description}</p>
            <p>price:${food.price}</p>
        </div>
    );
}