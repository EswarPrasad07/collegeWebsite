import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Page heading section */}
      <section className="about-banner">
        <h1>About GPREC</h1>
        <p>Learn more about our institution and its journey</p>
      </section>

      {/* College introduction section */}
      <section className="about-intro">

        <div className="about-image">
          <img src="/campus.jpg" alt="GPREC College Campus" />
        </div>

        <div className="about-content">
          <h2>Who We Are</h2>

          <p>
            G. Pulla Reddy Engineering College is an educational institution
            focused on providing quality technical education and developing
            skilled professionals.
          </p>

          <p>
            Our institution aims to create a learning environment that
            encourages academic excellence, innovation, practical knowledge,
            and professional development.
          </p>
        </div>

      </section>

      {/* Vision and mission section */}
      <section className="vision-mission">

        <div className="about-info-card">
          <h2>Our Vision</h2>
          <p>
            To provide quality education and develop responsible professionals
            who contribute positively to society.
          </p>
        </div>

        <div className="about-info-card">
          <h2>Our Mission</h2>
          <p>
            To encourage learning, research, innovation, and professional
            skills through an effective academic environment.
          </p>
        </div>

      </section>

      {/* Core values section */}
      <section className="core-values">
        <h2>Our Core Values</h2>

        <div className="values-grid">

          <div className="value-card">
            <h3>Excellence</h3>
            <p>Striving for high standards in education and learning.</p>
          </div>

          <div className="value-card">
            <h3>Innovation</h3>
            <p>Encouraging creativity and new ideas.</p>
          </div>

          <div className="value-card">
            <h3>Integrity</h3>
            <p>Following honesty, responsibility, and ethical practices.</p>
          </div>

          <div className="value-card">
            <h3>Teamwork</h3>
            <p>Working together to achieve common goals.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;