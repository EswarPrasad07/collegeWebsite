
import React, { useEffect, useState } from "react";
import "./home.css";
import { Link } from "react-router-dom";


function Home() {

    // Stores the index of the currently displayed image
  const [currentImage, setCurrentImage] = useState(0);

  // List of images used in the hero slideshow
  const images = [
    "/campus.jpg",
    "/campus2.jpg",
    "/campus3.jpeg",
    "/campus4.jpg",
    "/campus5.jpg",
    
  ];

  // Automatically changes the image every 3 seconds
  useEffect(() => {

    const interval = setInterval(() => {

      // Move to the next image; return to the first after the last
      setCurrentImage((previousImage) =>
        (previousImage + 1) % images.length
      );

    }, 3000);

    // Clears the interval when the component is removed
    return () => clearInterval(interval);

  }, [images.length]);

  return (
    <div className="home-page">
     {/* Hero section displays images one after another */}
     <section className="hero" id="home">

        <img
          src={images[currentImage]}
          alt="College banner"
        />

      </section>

    {/* About section - Provides information about the college */}
<section className="about" id="about">

  {/* Section heading */}
  <h2>About GPREC</h2>

  {/* College introduction */}
  <p>
    G. Pulla Reddy Engineering College is a reputed engineering
    institution committed to providing quality technical education.
    The college focuses on academic excellence, practical learning,
    innovation, and overall student development.
  </p>

  {/* College highlights */}
  <div className="about-highlights">

    <div className="about-card">
      <h3>Quality Education</h3>
      <p>Providing strong academic foundations and technical knowledge.</p>
    </div>

    <div className="about-card">
      <h3>Experienced Faculty</h3>
      <p>Supporting students through guidance and quality teaching.</p>
    </div>

    <div className="about-card">
      <h3>Career Opportunities</h3>
      <p>Encouraging students to develop skills for their careers.</p>
    </div>

  </div>

</section>

      {/* Highlights Section */}
      <section className="highlights">
        <h2>Explore Our College</h2>

        <p className="section-subtitle">
          Discover the opportunities and facilities at GPREC
        </p>

        <div className="highlight-container">

          {/* Academics card */}
          <div className="highlight-card">
            <div className="card-icon">🎓</div>
            <h3>Academics</h3>
            <p>Quality education and academic excellence.</p>
          </div>

          {/* Departments card - Navigates to Departments page */}
          <Link to="/departments" className="highlight-card">
            <div className="card-icon">💻</div>
            <h3>Departments</h3>
            <p>Explore engineering disciplines and specialized learning.</p>
          </Link>

          {/* Placements card - Navigates to Placements page */}
          <Link to="/placements" className="highlight-card">
            <div className="card-icon">🚀</div>
            <h3>Placements</h3>
            <p>Explore career development opportunities.</p>
          </Link>

          {/* Campus Life card */}
          <div className="highlight-card">
            <div className="card-icon">🏛️</div>
            <h3>Campus Life</h3>
            <p>Explore student activities and campus facilities.</p>
          </div>

        </div>
      </section>

      {/* Facilities Section */}
      <section className="facilities" id="facilities">
        <h2>Our Campus Facilities</h2>

        <div className="facility-container">

          <div className="facility-card">
            <img src="/Library_img.jpeg" alt="Library" />
            <h3>Library</h3>
          </div>

          <div className="facility-card">
            <img src="/lab_img.jpg" alt="Laboratory" />
            <h3>Laboratories</h3>
          </div>

          <div className="facility-card">
            <img src="/clg_event_img.jpeg" alt="College Events" />
            <h3>College Activities</h3>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
