import { IFood } from "../Types/IFood";
import LS_USER_KEY from "./Constant";

const BASE_URL = "http://localhost:8080/foods";

// GET TOKEN
const getToken = () => localStorage.getItem(LS_USER_KEY);

// ADD FOOD
export const addFood = async (food: IFood): Promise<IFood | null> => {
  try {
    const raw = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(food),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Food added successfully");
      return res.data;
    }

    alert("Food not added");
    return null;
  } catch (error) {
    console.log("Add food error:", error);
    alert("Something went wrong");
    return null;
  }
};

// GET FOODS
export const getFoods = async (): Promise<IFood[] | null> => {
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

    alert("Get food failed");
    return null;
  } catch (error) {
    console.log(error);
    alert("Failed to fetch foods");
    return null;
  }
};

// DELETE FOOD
export const deleteFood = async (id: string): Promise<string | null> => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });

    const res = await raw.json();

    if (res.success) {
      alert("Food deleted successfully");
      return res.data;
    }

    alert("Food not deleted");
    return null;
  } catch (error) {
    console.log("Delete error:", error);
    alert("Something went wrong");
    return null;
  }
};

// PUT FOOD
export const changeFood = async (
  id: string,
  food: IFood,
): Promise<IFood | null> => {
  try {
    const raw = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(food),
    });

    const res = await raw.json();

    if (res.success) {
      alert("Food replaced successfully");
      return res.data;
    }

    alert("Food not replaced");
    return null;
  } catch (error) {
    console.log("Replace error:", error);
    alert("Something went wrong");
    return null;
  }
};

// PATCH FOOD
export const updateFood = async (
  id: string,
  updates: Partial<IFood>,
): Promise<IFood | null> => {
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
      alert("Food updated successfully");
      return res.data;
    }

    alert("Food not updated");
    return null;
  } catch (error) {
    console.log("Update error:", error);
    alert("Something went wrong");
    return null;
  }
};
