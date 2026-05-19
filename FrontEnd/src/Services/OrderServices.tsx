import { IOrder } from "../Types/IOrder";
import LS_USER_KEY from "./Constant";

const BASE_URL = "http://localhost:8080/orders";

// GET TOKEN
const getToken = () => localStorage.getItem(LS_USER_KEY);

// ADD ORDER
export const addOrder = async (order: IOrder): Promise<IOrder | null> => {
  try {
    const raw = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(order),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order added successfully");
      return res.data;
    }

    alert("Order not added");
    return null;
  } catch (error) {
    console.log("Add order error:", error);
    alert("Something went wrong");
    return null;
  }
};

// GET ORDERS
export const getOrders = async (): Promise<IOrder[] | null> => {
  try {
    const raw = await fetch(BASE_URL, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });

    const res = await raw.json();

    if (res.success) {
      return res.data;
    }

    alert("Get orders failed");
    return null;
  } catch (error) {
    console.log("Get orders error:", error);
    alert("Failed to fetch orders");
    return null;
  }
};

// DELETE ORDER

export const deleteOrder = async (id: string): Promise<string | null> => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order deleted successfully");
      return res.data;
    }

    alert("Order not deleted");
    return null;
  } catch (error) {
    console.log("Delete order error:", error);
    alert("Something went wrong");
    return null;
  }
};

// PUT ORDER
export const changeOrder = async (
  id: string,
  order: IOrder,
): Promise<IOrder | null> => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(order),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order replaced successfully");
      return res.data;
    }

    alert("Order not replaced");
    return null;
  } catch (error) {
    console.log("Replace order error:", error);
    alert("Something went wrong");
    return null;
  }
};

// PATCH ORDER
export const updateOrder = async (
  id: string,
  updates: Partial<IOrder>,
): Promise<IOrder | null> => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(updates),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order updated successfully");
      return res.data;
    }

    alert("Order not updated");
    return null;
  } catch (error) {
    console.log("Update order error:", error);
    alert("Something went wrong");
    return null;
  }
};
