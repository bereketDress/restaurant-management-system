import { IFood } from "../Types/IFood";

const URL = "http://localhost:8080/foods";


export const addFood = async (food: IFood, token: string) => {
  try {
    const res = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(food),
    });

    const data = await res.json();

    alert(data.success ? "Food added successfully" : "Failed to add food");
  } catch (error) {
    console.log(error);
    alert("Failed to add food");
  }
};


export const getFoods = async (token: string) => {
  try {
    const res = await fetch(URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (data.success) {
      return data.data;
    } else {
      alert("Get food failed");
    }
  } catch (error) {
    console.log(error);
    alert("Failed to fetch foods");
  }
};

export const deleteFood = async (id: string, token: string) => {
  try {
    const res = await fetch(`${URL}/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    alert(data.success ? "Deleted successfully" : "Delete failed");
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};

export const changeFood = async (id: string, food: IFood, token: string) => {
  try {
    const res = await fetch(`${URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(food),
    });

    const data = await res.json();

    alert(data.success ? "Food replaced successfully" : "Replace failed");
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};


export const updateFood = async (id: string, updates: Partial<IFood>, token: string) => {
  
  try {
    const res = await fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });

    const data = await res.json();

    alert(data.success ? "Updated successfully" : "Update failed");
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};