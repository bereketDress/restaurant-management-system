import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home";
import FoodsPage from "../Pages/FoodPage";
import OrdersPage from "../Pages/OrderPage";
import LoginPage from "../../../../assignment/LoginPage";


export default function Layout() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Home />} />
        <Route path="/foods" element={<FoodsPage />} />
        <Route  path="/orders" element={<OrdersPage />} />
      </Routes>
    </BrowserRouter>
  );
}