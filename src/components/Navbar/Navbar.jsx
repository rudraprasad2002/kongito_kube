import React from "react";
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="  px-8 py-4  ">
      <div className="text-2xl font-bold"><img src="https://img.icons8.com/color/48/dynamics-365.png" alt="" /></div>
      <ul className=" navbar gap-6 ">
        <li className="">Home</li>
        <li className="">Contact</li>
        <li className="">AboutUs</li>
        <li className="">Recommended</li>
        <li className="">JobCareer</li>
      </ul>
      <div className="search-bar ">
        <input type="text" placeholder="Search" className="form-control "/>
       
        
      </div>
    </nav>
  );
};

export default Navbar;
