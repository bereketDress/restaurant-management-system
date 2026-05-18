import { Router } from "express";
import { deleteOrder, getAllOrders } from "../Controller/OrderController";
import { authMiddleware } from "../Middleware/authMiddleware";

const orderRouter = Router();

orderRouter.get("/", authMiddleware, getAllOrders);
orderRouter.delete("/:id", authMiddleware, deleteOrder);


export default orderRouter;