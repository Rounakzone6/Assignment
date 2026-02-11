import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/AddMember";
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import Home from "../pages/Home";
import AddBook from "../pages/AddBook";

const App = () => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : "",
  );
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home token={token} />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/new-book" element={<AddBook />} />
      </Routes>
    </div>
  );
};

export default App;
