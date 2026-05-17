
import { IFood } from "./Food";

export default interface IOrder {
  id: string;
  foods: IFood[];
  userId: string;
  totalPrice: number;
  status: "pending" | "completed" | "cancelled";
}