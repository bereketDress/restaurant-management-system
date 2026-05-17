import { IOrder } from "../Types/IOrder";
import OrderCard from "./OrderCard";

type Props = {
  orders: IOrder[];
};

export default function OrderList({ orders }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {orders.map((o) => (
        <OrderCard key={o.id} order={o} />
      ))}
    </div>
  );
}