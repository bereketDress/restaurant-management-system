import { Router } from "express";
import { deleteFood, getAllFoods } from "../Controller/FoodController";
import { authMiddleware } from "../Middleware/authMiddleware";

const foodrouter = Router();

foodrouter.get("/", authMiddleware, getAllFoods);
foodrouter.delete("/:id", authMiddleware, deleteFood)

export default foodrouter;