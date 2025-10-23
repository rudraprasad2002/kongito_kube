import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import Career from "./pages/Career";
import Footer from "./components/Footer/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career" element={<Career />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
