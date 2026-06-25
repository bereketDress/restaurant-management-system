import { IFood } from "../Types/IFood";

const BASE_URL = "http://localhost:8080/foods";  

export const addFood = async (food: IFood, token: string): Promise<boolean> => {
  const raw = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(food),
  });
  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to add food");
  return true;
};

export const getFoods = async (token: string): Promise<IFood[]> => {
  const raw = await fetch(BASE_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const res = await raw.json();
  if (!res.success) throw new Error("Failed to fetch foods");
  return res.data;
};

export const deleteFood = async (id: string, token: string): Promise<boolean> => {
  const raw = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to delete food");
  return true;
};


export const changeFood = async (id: string, food: IFood, token: string): Promise<boolean> => {
  const raw = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(food),
  });
  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to replace food");
  return true;
};

export const updateFood = async (id: string, updates: Partial<IFood>, token: string): Promise<boolean> => {
  const raw = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(updates),
  });
  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to update food");
  return true;
};