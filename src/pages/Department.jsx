import React from "react";
import "./Department.css";

function Departments() {
  // List of departments displayed on the page
  const departments = [
    {
      name: "Computer Science and Engineering",
      description: "Learn programming, software development, and computer technologies.",
    },
    {
      name: "Computer Science and Data Science",
      description: "Explore data analysis, machine learning, and intelligent systems.",
    },
    {
      name: "Electronics and Communication Engineering",
      description: "Study electronic circuits, communication systems, and embedded technologies.",
    },
    {
      name: "Electrical and Electronics Engineering",
      description: "Understand electrical systems, power generation, and electrical machines.",
    },
    {
      name: "Mechanical Engineering",
      description: "Learn about machines, manufacturing, and mechanical design.",
    },
    {
      name: "Civil Engineering",
      description: "Explore construction, structural design, and infrastructure.",
    },
  ];

  return (
    <div className="departments-page">
      {/* Page heading */}
      <section className="departments-banner">
        <h1>Our Departments</h1>
        <p>Explore academic opportunities at GPREC</p>
      </section>

      {/* Display all departments */}
      <section className="departments-container">
        <h2>Academic Departments</h2>

        <div className="department-grid">
          {departments.map((department, index) => (
            <div className="department-card" key={index}>
              <h3>{department.name}</h3>
              <p>{department.description}</p>
              <button>Learn More</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Departments;