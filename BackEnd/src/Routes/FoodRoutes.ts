import { Router } from "express";
import { deleteFood, getAllFoods, updateFood, addFood, changeFood } from "../Controller/FoodController";
import  authMiddleware from "../Middleware/authMiddleware";

const foodrouter = Router();

foodrouter.get("/", authMiddleware, getAllFoods);
foodrouter.post("/", authMiddleware, addFood);
foodrouter.delete("/:id", authMiddleware, deleteFood);
foodrouter.patch("/:id", authMiddleware, updateFood);
foodrouter.put("/:id", authMiddleware, changeFood);

export default foodrouter;