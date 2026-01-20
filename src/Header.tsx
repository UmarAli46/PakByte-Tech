import React from "react";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";
import LogoImg from "./assets/PakByte_Tech.png";

const Header: React.FC = () => {
  return (
    <header className="navbar">
      <div className="logo"><Link to="/"><img src={LogoImg} alt="Logo" /></Link></div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/Product">Products</Link></li>
        <li><Link to="/Categories">Categories</Link></li>
        <li><Link to="/Deals">Deals</Link></li>
      </ul>
      <AddToCart />    
    </header>
  );
};

export default Header;