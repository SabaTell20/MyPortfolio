import React from "react";
import "./Home.css";
import {
  FaIdCard,
  FaUniversity,
  FaLaptopCode,
  FaBook,
  FaUserTie,
  FaCalendarAlt,
FaDownload
} from "react-icons/fa";

export default function Home() {
  return (
    <div className="home-wrapper">

      {/* Profile Card */}
      <div className="profile-card">
        <div className="avatar">SB</div>
        <h1 className="name">Saba Basem Maan Tell</h1>
        <p className="subtitle">Business Information Technology Student</p>
      </div>

      {/* About Me */}
      <div className="about-card">
        <h2>About Me</h2>
        <p>
          I am a Business Information Technology student at the University of Jordan
          with a strong passion for academic excellence and continuous learning.
          I value hard work, determination, and discipline, and I strive to give my
          best in all my academic responsibilities. I am deeply committed to
          developing my knowledge and skills in the field of information technology,
          and I aspire to achieve ambitious goals and make a meaningful impact
          in the future.
        </p>
      </div>

    <div className="video-section">
    <h3>Introduction Video</h3>

    <video 
        controls 
        width="100%" 
        poster="/thumbnail.jpg"
    >
        <source src="/intro.mp4" type="video/mp4" />
    </video>
    </div>

<div className="info-card">
  <div className="info-grid">

    <div className="info-item">
      <div className="info-label">
        <FaIdCard />
        <span>ID:</span>
      </div>
      <p>0228609</p>
    </div>

    <div className="info-item">
      <div className="info-label">
        <FaBook />
        <span>Course:</span>
      </div>
      <p>Project Management</p>
    </div>

    <div className="info-item">
      <div className="info-label">
        <FaUniversity />
        <span>University:</span>
      </div>
      <p>University of Jordan</p>
    </div>

    <div className="info-item">
      <div className="info-label">
        <FaUserTie />
        <span>Instructor:</span>
      </div>
      <p>Ahmad Khraisat</p>
    </div>

    <div className="info-item">
      <div className="info-label">
        <FaLaptopCode />
        <span>Major:</span>
      </div>
      <p>Business Information Technology</p>
    </div>

    <div className="info-item">
      <div className="info-label">
        <FaCalendarAlt />
        <span>Semester:</span>
      </div>
      <p>First Semester – Fourth Year – 2025/2026</p>
    </div>

  </div>
</div>
      {/* Quote */}
      <div className="quote-card">
        <p>“Believe you can and you're halfway there.”</p>
        <span>— Theodore Roosevelt</span>
      </div>

      {/* Resume */}
      <a href="/Saba_Tell_CV.pdf" download className="resume-btn">
        <FaDownload /> Download Resume
      </a>

    </div>
  );
}
