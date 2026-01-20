import React, { useState } from "react";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";
import LogoImg from "./assets/PakByte_Tech.png";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={LogoImg} alt="Logo" />
        </Link>
      </div>

      {/* Hamburger Menu Icon */}
      <div className={`menu-toggle ${isMenuOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${isMenuOpen ? "nav-active" : ""}`}>
        <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
        <li><Link to="/Product" onClick={() => setIsMenuOpen(false)}>Products</Link></li>
        <li><Link to="/Categories" onClick={() => setIsMenuOpen(false)}>Categories</Link></li>
        <li><Link to="/Deals" onClick={() => setIsMenuOpen(false)}>Deals</Link></li>
      </ul>

      <div className="header-actions">
        <AddToCart />
      </div>
    </header>
  );
};

export default Header;