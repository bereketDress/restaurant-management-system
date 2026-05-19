import express from "express";
import cors from "cors";
import foodrouter from "./Routes/FoodRoutes";
import orderRouter from "./Routes/OrderRoutes";
import { errorHandler } from "./Middleware/ErrorHandler";
import  userRoutes from "./Routes/UserRoutes"

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/foods", foodrouter);
app.use("/orders", orderRouter);
app.use("/users",  userRoutes); 

// error handler
app.use(errorHandler);

const port = 8080;
app.listen(port, () => {
  console.log(`port is running...${port}`);
});