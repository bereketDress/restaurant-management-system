const BASE_URL = "http://localhost:8080";

export const signupService = async (name: string, email: string, password: string) => {
  try {
    const raw = await fetch(`${BASE_URL}/users/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const res = await raw.json();

    return res;
  } catch (error) {
    console.log(error);
    return {success: false, message: "Something went wrong",
    };
  }
};

export const loginService = async ( email: string, password: string) => {
  try {
    const raw = await fetch(`${BASE_URL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const res = await raw.json();

   
    if (res.success && res.token) {
      localStorage.setItem("token", res.token);
    }
    return res;
  } catch (error) {
    console.log(error);
    return {success: false, message: "Something went wrong"};
  }
};