import bcrypt from "bcryptjs";
import IUser from "../models/User";

const users: IUser[]= [
  {
    id: "001",
    name: "Bereket",
    email: "bk@gmail.com",
    password: bcrypt.hashSync("468512",12)
  },
  {
    id: "002",
    name: "john",
    email: "john@gmail.com",
    password: bcrypt.hashSync("1234",10)
  },
];
export default users;
