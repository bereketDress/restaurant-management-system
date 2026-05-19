import { Request, Response } from "express";
import orderData from "../Data/OrderData";
import { v4 as uuidv4 } from "uuid";

const getValidId = (req: Request, res: Response): string | null => {
  const { id } = req.params;
  if (!id || typeof id !== "string") {
    res.status(400).json({ success: false, message: "Invalid or missing id" });
    return null;
  }
  return id;
};

export const getAllOrders = (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: orderData });
};

export const addOrder = (req: Request, res: Response) => {
  const found = orderData.find((order) => order.userId === req.body.userId);
  if (found) return res.status(400).json({ success: false, message: "Order already exists" });

  const newOrder = { id: uuidv4(), ...req.body };
  orderData.push(newOrder);
  return res.status(201).json({ success: true, data: newOrder });
};

export const deleteOrder = (req: Request, res: Response) => {
  const id = getValidId(req, res);
  if (!id) return;

  const index = orderData.findIndex((order) => order.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Order not found" });

  orderData.splice(index, 1);
  return res.status(200).json({ success: true, data: "Order deleted" });
};

export const updateOrder = (req: Request, res: Response) => {
  const id = getValidId(req, res);
  if (!id) return;

  const index = orderData.findIndex((order) => order.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Order not found" });

  const { id: _, ...more } = req.body;
  orderData[index] = { ...orderData[index], ...more };
  return res.status(200).json({ success: true, data: orderData[index] });
};

export const changeOrder = (req: Request, res: Response) => {
  const id = getValidId(req, res);
  if (!id) return;

  const index = orderData.findIndex((order) => order.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Order not found" });

  orderData[index] = { ...req.body, id };
  return res.status(200).json({ success: true, data: orderData[index] });
};