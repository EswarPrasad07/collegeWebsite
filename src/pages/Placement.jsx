import React from "react";
import "./Placements.css";

function Placements() {
  // Sample placement statistics
  const placementStats = [
    { number: "500+", label: "Students Placed" },
    { number: "100+", label: "Recruiting Companies" },
    { number: "16 LPA", label: "Highest Package" },
    { number: "5 LPA", label: "Average Package" },
  ];

  // Sample companies visiting the college
  const companies = [
    "TCS",
    "Infosys",
    "Wipro",
    "Accenture",
    "Capgemini",
    "Cognizant",
  ];

  return (
    <div className="placements-page">

      {/* Page banner */}
      <section className="placements-banner">
        <h1>Placements</h1>
        <p>Building careers and creating opportunities</p>
      </section>

      {/* Placement introduction */}
      <section className="placements-intro">
        <h2>Career Opportunities at GPREC</h2>
        <p>
          Our placement activities aim to connect students with industry
          opportunities through training, career guidance, and recruitment
          drives.
        </p>
      </section>

      {/* Placement statistics */}
      <section className="placement-stats">
        {placementStats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Recruiting companies */}
      <section className="recruiters">
        <h2>Our Recruiters</h2>

        <div className="company-grid">
          {companies.map((company, index) => (
            <div className="company-card" key={index}>
              {company}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Placements;