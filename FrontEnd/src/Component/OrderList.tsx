import { IOrder } from "../Types/IOrder";
import OrderCard from "./OrderCard";

type Props = {
  orders: IOrder[];
  onDel?: (id: string) => void;
};


export default function OrderList({ orders,onDel }: Props) {
    return (
      <div className="flex flex-wrap gap-3">
        {orders.map((ord) => (
          <OrderCard key={ord.id} order={ord} onDel={onDel} />
        ))}
      </div>
    );
  }