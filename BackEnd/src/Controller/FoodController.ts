import { Request, Response } from "express";
import foodData from "../Data/FoodData";

export const getAllFoods = (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: foodData });
};
export const deleteFood = (req: Request, res: Response) => {
    const { id } = req.params;
    const index = foodData.findIndex(s => s.id === id);
    if (index===-1) {
        return res.status(404).json({ success: false, data: "id not found" })
    }
    foodData.splice(index, 1);
    return res.status(200).json({ success: true, data: "food deleted" });
}