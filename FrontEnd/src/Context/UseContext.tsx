import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import MyContext from "./CreatContext";

export default function ProtectedRoute() {
  const context = useContext(MyContext);

  if (!context) {
    throw new Error("Context must be used inside provider");
  }

  const { authenticated } = context;

  return authenticated ? (<Outlet />) : (<Navigate to="/login" replace />);
}