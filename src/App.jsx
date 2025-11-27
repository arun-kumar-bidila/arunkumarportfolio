import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import TechnicalSkills from "./components/TechnicalSkills/TechnicalSkills";
import "./index.css";
const App = () => {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      
      {/* Top-left glow */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-green-300/20 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3"></div>

      {/* Top-right glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-green-300/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>

      {/* Bottom-left glow */}
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-green-300/20 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3"></div>

      {/* Bottom-right glow */}
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-green-300/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
     
      <Navbar />
      <Home />
      <About/>
      <TechnicalSkills/>
      

     
    </div>
  );
};

export default App;
