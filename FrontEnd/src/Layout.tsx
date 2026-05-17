import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import FoodsPage from "./Pages/FoodPage";
import OrdersPage from "./Pages/OrderPage";
export default function App() {

  // Those names are from page folder

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/foods" element={<FoodsPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        
      </Routes>
    </BrowserRouter>
  );
}

// Via Home:use when we need to see everything together
// URL: localhost:3000/
// layout → Home → FoodList → FoodCard


// Via FoodsPage:when we need to see one of them
// URL: localhost:3000/foods
// layout → FoodsPage → FoodList → FoodCard