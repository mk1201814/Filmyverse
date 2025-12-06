import React from "react";
import Header from "./components.js/Header";
import Card from "./components.js/Card";
import { Route, Routes } from "react-router-dom";
import Login from './components.js/Login';
import AdminPanel from "./components.js/AdminPanel";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Card />} />
        <Route path="/login" element={<Login />} />
        <Route path="/AdminPanel" element={<AdminPanel/>} />
        
      </Routes>
    </div>
  );
}

export default App;
