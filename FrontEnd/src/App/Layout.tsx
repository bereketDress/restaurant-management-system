import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "../Context/UseContext";
import FoodPage from "../Pages/FoodPage";
import Home from "../Pages/Home";
import LoginPage from "../Pages/LoginPage";
import OrderPage from "../Pages/OrderPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/foods" element={<FoodPage />} />
        <Route path="/orders" element={<OrderPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
