import React from "react";
import { FaEnvelope, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-wrapper">
      <h2 className="contact-title">Contact Information</h2>
      <p className="contact-subtitle">
        You can reach me through the following channels for academic or professional communication.
      </p>

     <div className="contact-card">

  <div className="contact-row">
    <FaEnvelope />
    <strong>Academic Email:</strong>
    <span>sba0228609@ju.edu.jo</span>
  </div>

  <div className="contact-row">
    <FaEnvelope />
    <strong>Personal Email:</strong>
    <span>Sabatal20@gmail.com</span>
  </div>

  <div className="contact-row">
    <FaLinkedin />
    <strong>LinkedIn:</strong>
    <a
      href="https://www.linkedin.com/in/saba-tell-074279391/"
      target="_blank"
      rel="noreferrer"
    >
      linkedin.com/in/saba-tell
    </a>
  </div>

  <div className="contact-row">
    <FaMapMarkerAlt />
    <strong>Location:</strong>
    <span>Amman, Jordan</span>
  </div>

</div>
    </div>
  );
}
