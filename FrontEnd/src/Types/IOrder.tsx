
import {IFood}  from "./IFood";

export interface IOrder {
  id: string;
  foods: IFood[];
  userId: string;
  totalPrice: number;
  status: "pending" | "completed" | "cancelled";
}