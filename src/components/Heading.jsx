import React from "react";
import { Link } from "react-router-dom";

const Heading = () => {
  return (
    <header className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-700 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        {/* Logo */}
        <h2 className="text-3xl font-bold text-white tracking-wide cursor-pointer">
          Movie<span className="text-yellow-300">Hub</span>
        </h2>

        {/* Navigation */}
        <nav className="flex items-center gap-8 text-lg font-medium">
          <a
            href="/"
            className="text-white hover:text-yellow-300 transition duration-300"
          >
            Home
          </a>

          <a
            href="/about"
            className="text-white hover:text-yellow-300 transition duration-300"
          >
            About
          </a>

          <a
            href="/contact"
            className="text-white hover:text-yellow-300 transition duration-300"
          >
            Contact
          </a>

          <a
            href="/product"
            className="text-white hover:text-yellow-300 transition duration-300"
          >
            Products
          </a>

          {/* Button */}
          <Link to="/login">
            <button className="bg-white text-emerald-700 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 hover:text-black transition duration-300">
              Login
            </button>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Heading;
