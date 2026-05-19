import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import users from "../Data/UserData";
import verifyToken from "../Middleware/authMiddleware";
import IUser from "../models/User";

const router = Router();
const JWT_SECRET = "me234";

// SIGNUP
router.post("/signup", (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const exists = users.find((u) => u.email === email);

  if (exists) {
    return res.status(400).json({
      success: false,
      data: { message: "User already exists" },
    });
  }

  const newUser: IUser = {
    id: String(users.length + 1),
    name,
    email,
    password: bcrypt.hashSync(password, 10),
  };

  users.push(newUser);

  return res.status(201).json({
    success: true,
    data: newUser,
  });
});

// LOGIN
router.post("/login", (req: Request, res: Response) => {
  const { email, password } = req.body;

  const found = users.find((u) => u.email === email);

  if (!found || !bcrypt.compareSync(password, found.password)) {
    return res.status(401).json({
      success: false,
      data: { message: "Wrong credentials" },
    });
  }

  const token = jwt.sign(
    { email: found.email },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.status(200).json({
    success: true,
    data: token,
  });
});


router.get("/", verifyToken, (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    data: users,
  });
});

export default router;