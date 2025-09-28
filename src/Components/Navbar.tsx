import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full bg-green-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">GreenLeaf</h1>
      <ul className="flex space-x-6">
        <li><a href="#home" className="hover:text-green-300">Home</a></li>
        <li><a href="#plants" className="hover:text-green-300">Plants</a></li>
        <li><a href="#about" className="hover:text-green-300">About</a></li>
        <li><a href="#contact" className="hover:text-green-300">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
