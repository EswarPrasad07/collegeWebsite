import React from "react";
import "./Events.css";

function Events() {

  // Sample events displayed on the page
  const events = [
    {
      title: "Technical Fest",
      date: "Coming Soon",
      image: "/tech.jpeg",
      description:
        "A platform for students to showcase technical skills, creativity, and innovation.",
    },
    {
      title: "Sports Day",
      date: "Coming Soon",
      image: "/sports.jpeg",
      description:
        "An opportunity for students to participate in sports and demonstrate teamwork.",
    },
    {
      title: "Cultural Fest",
      date: "Coming Soon",
      image: "/fest.jpg",
      description:
        "Celebrate culture, creativity, music, dance, and student talent.",
    },
  ];

  return (
    <div className="events-page">

      {/* Events page banner */}
      <section className="events-banner">
        <h1>Events & Activities</h1>
        <p>Discover what's happening at GPREC</p>
      </section>

      {/* Introduction */}
      <section className="events-intro">
        <h2>Campus Events</h2>
        <p>
          College events provide opportunities for students to learn,
          participate, collaborate, and develop skills beyond academics.
        </p>
      </section>

      {/* Display event cards */}
      <section className="events-container">
        <div className="events-grid">

          {events.map((event, index) => (
            <div className="event-card" key={index}>

              {/* Event image */}
              <img src={event.image} alt={event.title} />

              {/* Event information */}
              <div className="event-details">
                <span>{event.date}</span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Events;