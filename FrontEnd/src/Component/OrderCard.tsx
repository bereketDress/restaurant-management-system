import { IOrder } from "../Types/IOrder";

type Props = {
  order: IOrder;
  onDel?: (id: string) => void
};

export default function OrderCard({ order, onDel }: Props) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 m-2">

      <h3 className="font-semibold text-gray-900">Order #{order.id}</h3>
      <div className="text-gray-500 text-sm my-1">
        {order.foods.map((fd) => (
          <p key={fd.id}>{fd.name}</p>
        ))}
      </div>

      <p className="text-gray-500 text-sm">User: {order.userId}</p>
      <p className="text-green-600 font-semibold">${order.totalPrice}</p>

      <span className=
      {`text-xs px-2 py-1 rounded-full font-medium
        ${order.status === "pending"   ? "bg-yellow-100 text-yellow-700" : ""}
        ${order.status === "completed" ? "bg-green-100 text-green-700"  : ""}
        ${order.status === "cancelled" ? "bg-red-100 text-red-700"      : ""}
      `}> {order.status}

      </span>

      {/* Delete button */}
      {onDel && (
        <button
          className="m-2 p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 block"
          onClick={() => onDel(order.id)}
        >
          Delete
        </button>
      )}
    </div>
  );
}