
import IOrder from "../models/Order"
import foodData from "./FoodData"
import users from "./UserData";

const orderData: IOrder[] = [
  {
    id: "1",
    foods: [foodData[0]!, foodData[1]!],
    userId: users[0]!.id,
    totalPrice: foodData[0]!.price + foodData[1]!.price,
    status: "pending",
  },
];
export default orderData;