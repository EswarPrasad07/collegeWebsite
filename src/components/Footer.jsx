import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    // Main footer section
    <footer className="footer">

      <div className="footer-container">

        {/* College information and contact details */}
        <div className="footer-column">
          <h3>GPREC</h3>

          <p>G. Pulla Reddy Engineering College</p>
          <p>Address: Kurnool, Andhra Pradesh, India</p>
          <p>Email: info@gprec.ac.in</p>
          <p>Phone: 08518-270957 (O) / 08518-280719 (D)</p>
        </div>

        {/* Quick navigation links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/placements">Placements</Link>
          <Link to="/events">Events</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Student portal links */}
        <div className="footer-column">
          <h3>Student Corner</h3>

          <a href="#">Student Login</a>
          <a href="#">Examination Portal</a>
          <a href="#">Academic Calendar</a>
        </div>

        {/* Faculty portal links */}
        <div className="footer-column">
          <h3>Faculty Corner</h3>

          <a href="#">Faculty Login</a>
          <a href="#">Faculty Resources</a>
          <a href="#">Staff Information</a>
        </div>

      </div>

      {/* Copyright information */}
      <div className="footer-bottom">
        <p>© 2026 GPREC. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;