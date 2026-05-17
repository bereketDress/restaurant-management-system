import { IOrder } from "../Types/IOrder";

type Props = {
  order: IOrder;
};

export default function OrderCard({ order }: Props) {
  return (
    <div className="border p-2">
      <h3>Order ID: {order.id}</h3>
      
      {order.foods.map((f) => (
        <p key={f.id}>{f.name}</p>
      ))}
      <p>User: {order.userId}</p>
      <p>Total: {order.totalPrice}</p>
      <p>Status: {order.status}</p>


    </div>
  );
}