import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import logo from '../assets/2.jpg';

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
   <div className="h-20 w-full fixed top-0 z-20 bg-transparen  px-6 grid grid-cols-3 items-center">
  

  <div className="flex items-center">
    <img 
      src={logo}
      alt="logo"
      className="h-[60px] w-[60px] rounded-full"
    />
  </div>


  <div className="flex justify-center gap-6 text-white">
    <Link to="/" className="hover:text-amber-400 hover:underline">Home</Link>
    <Link to="/about" className="hover:text-amber-400 hover:underline">About</Link>
    {/* <Link to="/services" className="hover:text-amber-400 hover:underline">Services</Link>
     <Link to="/grid" className="hover:text-amber-400 hover:underline">Grid</Link>
     <Link to="/grid1" className="hover:text-amber-400 hover:underline">Grid1</Link> */}
     {/* <Link to="/grid2" className="hover:text-amber-400 hover:underline">Grid2</Link>
     <Link to="/grid3" className="hover:text-amber-400 hover:underline">Grid3</Link>
     <Link to="/grid4" className="hover:text-amber-400 hover:underline">Grid4</Link>
     <Link to="/grid5" className="hover:text-amber-400 hover:underline">Grid5</Link>
     <Link to="/grid6" className="hover:text-amber-400 hover:underline">Grid6</Link> */}
        <Link to="/row" className="hover:text-amber-400 hover:underline">Row</Link>
         <Link to="/api" className="hover:text-amber-400 hover:underline">Api</Link>
            <Link to="/showdata" className="hover:text-amber-400 hover:underline">Data</Link>
                <Link to="/search" className="hover:text-amber-400 hover:underline">Search</Link>
          {/* <Link to="/array" className="hover:text-amber-400 hover:underline">Array</Link>
          <Link to="/modal" className="hover:text-amber-400 hover:underline">Modal</Link> */}
          {/* <Link to="/try" className="hover:text-amber-400 hover:underline">tryModal</Link> */}
          <Link to="/home1" className="hover:text-amber-400 hover:underline">Home1</Link>
                 <Link to="/people" className="hover:text-amber-400 hover:underline">People</Link>
                   <Link to="/insert" className="hover:text-amber-400 hover:underline">People</Link>
         
     

  </div>

  <div className="flex justify-end">
    <div 
      onClick={() => setDarkMode(!darkMode)}
      className="text-amber-600 hover:bg-violet-500 hover:text-white px-3 py-1 rounded cursor-pointer"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </div>
  </div>

</div>
  );
};

export default Header;