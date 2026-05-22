import { IOrder } from "../Types/IOrder";

const BASE_URL = "http://localhost:8080/orders";

export const addOrder = async (order: IOrder, token: string): Promise<boolean> => {
  const raw = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(order),
  });

  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to add order");
  return true;
};

export const getOrders = async (token: string): Promise<IOrder[]> => {
  const raw = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to fetch orders");
  return res.data;
};

export const deleteOrder = async (id: string, token: string): Promise<boolean> => {
  const raw = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to delete order");
  return true;
};

export const changeOrder = async (id: string, order: IOrder, token: string): Promise<boolean> => {
  const raw = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(order),
  });

  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to replace order");
  return true;
};

export const updateOrder = async (id: string, updates: Partial<IOrder>, token: string): Promise<boolean> => {
  const raw = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });

  if (!raw.ok) throw new Error(`HTTP error: ${raw.status}`);
  const res = await raw.json();
  if (!res.success) throw new Error("Failed to update order");
  return true;
};