import { IOrder } from "../Types/IOrder";

type Props = {
  order: IOrder;
  onDel?: ((id: string) => void) | undefined;
};

export default function OrderCard({ order, onDel }: Props) {

  const statusStyle: Record<string, string> = {
    pending:   "bg-yellow-100 text-yellow-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const base  = "text-xs px-2 py-1 rounded-full font-medium";
  const color = statusStyle[order.status] ?? "bg-gray-100 text-gray-700";

  const renderDeleteButton = () => {
    if (!onDel) return null;
    return (
      <button
        className="m-2 p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 block"
        onClick={() => onDel(order.id)}
      >
        Delete
      </button>
    );
  };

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

      <span className={`${base} ${color}`}>
        {order.status}
      </span>

      {renderDeleteButton()}

    </div>
  );
}
