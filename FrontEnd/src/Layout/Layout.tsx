import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import FoodsPage from "../Pages/FoodPage";
import OrdersPage from "../Pages/OrderPage";
import LoginPage from "../Pages/LoginPage";
import ProtectedRoute from "../Authentication/UseContext";

export default function Layout() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/foods" element={<FoodsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}