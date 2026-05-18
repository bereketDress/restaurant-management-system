import { Request, Response } from "express";
import orderData from "../Data/OrderData";


export const getAllOrders = (req: Request, res: Response) => {
    res.status(200).json({ success: true, data: orderData });
};
export const deleteOrder = (req: Request, res: Response) => {
    const { id } = req.params;
    const index = orderData.findIndex(s => s.id === id);
    if (index===-1) {
        return res.status(404).json({ success: false, data: "id not found" })
    }
    orderData.splice(index, 1);
    return res.status(200).json({ success: true, data: "order deleted" });
}