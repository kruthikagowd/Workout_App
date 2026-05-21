import React from "react";
import { Link } from "react-router-dom";
import { FaDumbbell } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg fixed top-0 w-full z-50">
      <div className="flex items-center gap-3">
        <FaDumbbell className="text-2xl text-green-400" />

        <h1 className="text-2xl font-bold tracking-wide">
          Workout App
        </h1>
      </div>

      <div className="flex gap-6 text-lg">
        <Link className="hover:text-green-400" to="/">
          Home
        </Link>

        <Link className="hover:text-green-400" to="/about">
          About
        </Link>

        <Link className="hover:text-green-400" to="/login">
          Login
        </Link>
<Link className="hover:text-green-400" to="/register">
          Register
        </Link>

        <Link className="hover:text-green-400" to="/ai-workout">
          AI Workout
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;