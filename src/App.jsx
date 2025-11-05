// src/App.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Menu from "./components/menu";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Courier from "./pages/Courier";
import Customer from "./pages/Customer";
import Menu_item from "./pages/Menu_item";
import Order_item from "./pages/Order_item";
import Order from "./pages/Order";
import Payment from "./pages/Payment";
import Restaurant from "./pages/Restaurant";
import Home from "./pages/Home";
import "./App.css";
import React from "react";

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courier" element={<Courier />} />
        <Route path="/customer" element={<Customer />} />
        <Route path="/menu_item" element={<Menu_item />} />
        <Route path="/order_item" element={<Order_item />} />
        <Route path="/order" element={<Order />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/restaurant" element={<Restaurant />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
