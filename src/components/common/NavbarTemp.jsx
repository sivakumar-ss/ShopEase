import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaUserCircle,
  FaShoppingCart,
  FaBoxOpen
} 
from "react-icons/fa";

import "../../styles/Navbar.css";

const Navbar = () => {

  const [showLoginMenu, setShowLoginMenu] = useState(false);

  const toggleMenu = () => {
    setShowLoginMenu(!showLoginMenu);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-left">
        <Link to="/" className="logo">
          ShopEase
        </Link>
      </div>

      {/* Search */}
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search for products, brands and more"
        />
        <button>
          <FaSearch />
        </button>
      </div>

      {/* Right Menu */}
      <div className="navbar-right">

        {/* Login Dropdown */}
        <div className="login-dropdown">

          <span
            className="nav-item"
            onClick={toggleMenu}
          >
            <FaUserCircle /> Login
          </span>

          {showLoginMenu && (
            <div className="dropdown-menu">
              <Link to="/login/customer">Customer Login</Link>
              <Link to="/login/seller">Seller Login</Link>
              <Link to="/login/admin">Admin Login</Link>
            </div>
          )}

        </div>

        {/* Orders */}
        <Link to="/my-orders" className="nav-item">
          <FaBoxOpen /> Orders
        </Link>

        {/* Cart */}
        <Link to="/cart" className="nav-item">
          <FaShoppingCart /> Cart
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;