import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="text-xl font-bold text-teal-400">Mental Wellness</h1>
      <div className="space-x-6">
        <Link to="/" className="hover:text-teal-400">Home</Link>
        <Link to="/community" className="hover:text-teal-400">Community</Link>
        <Link to="/journal" className="hover:text-teal-400">Journal</Link>
        <Link to="/meditation" className="hover:text-teal-400">Meditation</Link>
        <Link to="/dashboard" className="hover:text-teal-400">Dashboard</Link>
      </div>
    </nav>
  );
}
