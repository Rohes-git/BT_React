import React from "react";

export const Hospital = () => {
  return (
    <div className="navbar">
      <nav className="logo">Life Care</nav>
      <img
        src="https://logodix.com/images_red-medical-cross-logo.png"  
        alt="Medical Cross Logo"
        style={{ width: "80px", height: "80px" }}
      />
      <ul className="nav-links">
        <li>Home</li>
        <li>About Us</li>
        <li>Store</li>
        <li>Services</li>
        <li>Contact</li>
      </ul>
    </div>
  );
};
