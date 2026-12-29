import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  // Store the values entered in the contact form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Update form data whenever the user types
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {

    //stops the browser from entire page reloading
    e.preventDefault();

    // Display submitted details for this frontend demo
    alert("Thank you "+formData.name +"! Your message has been submitted.");

    // Clear the form after submission
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">

      {/* Contact page banner */}
      <section className="contact-banner">
        <h1>Contact Us</h1>
        <p>We would love to hear from you</p>
      </section>

      {/* Contact information and form */}
      <section className="contact-container">

        {/* College contact information */}
        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Have questions about admissions or academics?
            Contact our college for more information.
          </p>

          <div className="contact-item">
            <h3>Address</h3>
            <p>GPREC, Kurnool, Andhra Pradesh, India</p>
          </div>

          <div className="contact-item">
            <h3>Email</h3>
            <p>Contact the college through its official email address.</p>
          </div>

          <div className="contact-item">
            <h3>Phone</h3>
            <p>Contact the college through its official phone number.</p>
          </div>
        </div>

        {/* Contact form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Write your message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Submit Message</button>

          </form>
        </div>

      </section>

    </div>
  );
}

export default Contact;