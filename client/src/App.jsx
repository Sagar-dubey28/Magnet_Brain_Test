import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Header from "./pages/Header";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import CartProvider from "./context/context";
import Cart from "./pages/cart";
import { Toaster } from "react-hot-toast";
import Success from "./component/success";
import Fail from "./component/fail";

function App() {
  return (
    <>
     <Toaster position="top-right"/>
      <CartProvider>
        <Header />
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/success" element={<Success/>}/>
            <Route path="/cancel" element={<Fail/>}/>
        </Routes>
        
      </CartProvider>
    </>
  );
}

export default App;
