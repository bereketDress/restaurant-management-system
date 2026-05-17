
const BASE_URL = "http://localhost:8080/foods";

// GET all orders
export const getFoods = async () => {
  const raw = await fetch(BASE_URL);
  const res = await raw.json();
  return res.data;
};

