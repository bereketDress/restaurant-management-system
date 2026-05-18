
const BASE_URL = "http://localhost:8080/orders";

// GET all orders
export const getOrders = async () => {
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
        alert("get order is failed")
    }
    catch (error) {
        console.log(error)
    }
};

// delete order
export const deleteOrder = async (id:string) => {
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
        alert(" order not deleted")
    }
    catch (error) {
        console.log(error)
    }

}



