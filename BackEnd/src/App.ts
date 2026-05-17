import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import foodData from "./Data/FoodData";
import orderData from "./Data/OrderData";

//========security check=============

const JWT_SECRET = process.env.JWT_SECRET!;
const app = express();
app.use(cors());
app.use(express.json());

const middleware=(req:Request,res:Response, next:NextFunction)=>{
    next();
}
app.use(middleware);

// food route
app.get("/foods",(req:Request,res:Response)=>{
    res.status(200).json({success:true, data:foodData})

});
// order route
app.get("/orders",(req:Request,res:Response)=>{
    res.status(200).json({success:true, data:orderData})

});


const errorHandler=(err:Error, req:Request, res:Response, next:NextFunction)=>{
    return res.status(500).json({sucess:false, data:{message:err.message}})
}
app.use(errorHandler)

const port=8080;
app.listen(port,()=>{
    console.log(`port is running...${port}`)
        });