
const BASE_URL = "http://localhost:8080/orders";

// GET all orders
export const getOrders = async () => {
  const res = await fetch(BASE_URL);
  const data = await res.json();
  return data.data;
};

