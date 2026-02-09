import React from "react";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div>
      {" "}
      <nav className="  p-6 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-green-600">📚 BookStore</h1>

          <div className="space-x-6 text-lg">
            <Link to="/" className="hover:text-blue-700">
              Home
            </Link>
            <Link to="/browse" className="hover:text-blue-700">
              Browse Books
            </Link>
            <Link to="/add" className="hover:text-blue-700">
              Add Book
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
