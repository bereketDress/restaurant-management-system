
const BASE_URL = "http://localhost:8080/foods";

// GET all orders
export const getFoods = async () => {
    try {
        const raw = await fetch(BASE_URL, {
            method: "GET",
            headers: {
                "Content-Type": "applicaton/json"
            }
        });

        const res = await raw.json();
        if (res.success)
            return res.data;
        alert("get food is failed")
    }
    catch (error) {
        console.log(error)
    }
};
// delete food
export const deleteFood = async (id:string) => {
    try {
        const raw = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })
        const res = await raw.json()
        if (res.success)
             return res.data
        alert(" food not deleted")
    }
    catch (error) {
        console.log(error)
    }

}

