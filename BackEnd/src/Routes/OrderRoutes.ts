import { Router } from "express";
import { deleteOrder, getAllOrders, updateOrder, addOrder, changeOrder } from "../Controller/OrderController";
import authMiddleware from "../Middleware/authMiddleware";

const orderRouter = Router();

orderRouter.get("/", authMiddleware, getAllOrders);
orderRouter.post("/", authMiddleware, addOrder);
orderRouter.delete("/:id", authMiddleware, deleteOrder);
orderRouter.patch("/:id", authMiddleware, updateOrder);
orderRouter.put("/:id", authMiddleware, changeOrder);

export default orderRouter;