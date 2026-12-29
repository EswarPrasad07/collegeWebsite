
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  // State to control whether the mobile menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the menu when the user clicks a navigation link
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Hamburger button - visible on mobile screens */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* College logo */}
      <div className="navbar-logo">
        <img
          src="/college_logo.png"
          alt="GPREC Logo"
          className="nav-img"
        />
      </div>

      

      {/* Navigation links */}
      <ul className={`nav-links ${menuOpen ? "active" : "`"}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>
        <li><Link to="/departments" onClick={closeMenu}>Departments</Link></li>
        <li><Link to="/placements" onClick={closeMenu}>Placements</Link></li>
        <li><Link to="/events" onClick={closeMenu}>Events</Link></li>
        <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
      </ul>

      {/* Admission button */}
      <Link to="/contact" className="apply-btn">
        Apply Now
      </Link>

    </nav>
  );
}

export default Navbar;
