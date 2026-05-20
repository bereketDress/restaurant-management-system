import { IOrder } from "../Types/IOrder";

const BASE_URL = "http://localhost:8080/orders";


export const addOrder = async (order: IOrder, token: string) => {
  try {
    const raw = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(order),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order added successfully");
    } else {
      alert("Order not added");
    }
  } catch (error) {
    console.log("Add order error:", error);
    alert("Something went wrong");
  }
};


export const getOrders = async (token: string) => {
  try {
    const raw = await fetch(BASE_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const res = await raw.json();

    if (res.success) {
      return res.data;
    } else {
      alert("Get orders failed");
    }
  } catch (error) {
    console.log("Get orders error:", error);
    alert("Failed to fetch orders");
  }
};


export const deleteOrder = async (id: string, token: string) => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order deleted successfully");
    } else {
      alert("Order not deleted");
    }
  } catch (error) {
    console.log("Delete order error:", error);
    alert("Something went wrong");
  }
};


export const changeOrder = async (id: string, order: IOrder, token: string) => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(order),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order replaced successfully");
    } else {
      alert("Order not replaced");
    }
  } catch (error) {
    console.log("Replace order error:", error);
    alert("Something went wrong");
  }
};


export const updateOrder = async (
  id: string,
  updates: Partial<IOrder>,
  token: string
) => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Order updated successfully");
    } else {
      alert("Order not updated");
    }
  } catch (error) {
    console.log("Update order error:", error);
    alert("Something went wrong");
  }
};