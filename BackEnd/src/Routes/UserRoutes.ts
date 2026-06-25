import { Router } from "express";
import verifyToken from "../Middleware/authMiddleware";

import { signup,login,getUsers } from "../Controller/UserController";

const userRouter = Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.get("/", verifyToken, getUsers);

export default userRouter;