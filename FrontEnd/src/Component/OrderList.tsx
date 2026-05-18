import { IOrder } from "../Types/IOrder";
import OrderCard from "./OrderCard";

type Props = {
  orders: IOrder[];
  onDel?: (id: string) => void// ? home page not use ondelete
};

//pass ord object as order prop with id as a key

export default function OrderList({ orders,onDel }: Props) {
    return (
      <div className="flex flex-wrap gap-3">
        {orders.map((ord) => (
          <OrderCard key={ord.id} order={ord} onDel={onDel} />
        ))}
      </div>
    );
  }