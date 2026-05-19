import { Request, Response } from "express";
import foodData from "../Data/FoodData";
import { v4 as uuidv4 } from "uuid";

const getValidId = (req: Request, res: Response): string | null => {
  const { id } = req.params;
  if (!id || typeof id !== "string") {// if falsify or not string
    res.status(400).json({ success: false, message: "Invalid or missing id" });
    return null;
  }
  return id;
};

export const getAllFoods = (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: foodData });
};

export const addFood = (req: Request, res: Response) => {
  const found = foodData.find((food) => food.name === req.body.name);
  if (found) return res.status(400).json({ success: false, message: "Food already exists" });

  const newFood= { id: uuidv4(), ...req.body };
  foodData.push(newFood);
  return res.status(201).json({ success: true, data: newFood });
};

export const deleteFood = (req: Request, res: Response) => {
  const id = getValidId(req, res);
  if (!id) return;

  const index = foodData.findIndex((food) => food.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Food not found" });

  foodData.splice(index, 1);
  return res.status(200).json({ success: true, data: "Food deleted" });
};

export const updateFood = (req: Request, res: Response) => {
  const id = getValidId(req, res);
  if (!id) return;

  const index = foodData.findIndex((food) => food.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Food not found" });

  const { id: _, ...more } = req.body; // id becomes same
  foodData[index] = { ...foodData[index], ...more };
  return res.status(200).json({ success: true, data: foodData[index] });
};

export const changeFood = (req: Request, res: Response) => {
  const id = getValidId(req, res);
  if (!id) return;

  const index = foodData.findIndex((food) => food.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Food not found" });

  const updatedFood= {...req.body, id };// old id win when we put at the end
  foodData[index] = updatedFood;
  return res.status(200).json({ success: true, data: updatedFood });
};