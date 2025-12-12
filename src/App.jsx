import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Owner from "./Pages/Owner";
import User from "./Pages/User";
import Admin from "./Pages/Admin";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="user" element={<User />} />
          <Route path="admin" element={<Admin />} />
          <Route path="owner" element={<Owner />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
export default App;
