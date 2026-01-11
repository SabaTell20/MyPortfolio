import React from "react";
import "./Activities.css";
import iftarImg from "../assets/activities/iftar-ieee.jpg";
import tedxImg from "../assets/activities/tedx.jpg";

export default function Activities() {
  return (
    <div className="activities-wrapper">

      <h2 className="page-title">Activities</h2>

      <div className="activities-grid">

        <div className="activity-card">
          <h3>Volunteering</h3>
          <img src={iftarImg} alt="Iftar with IEEE" />          <p>
            Participated in Iftar for Orphans (Ftoor Aytam) organized by IEEE during
            Ramadan, contributing to community support and social responsibility.
          </p>
        </div>

        <div className="activity-card">
          <h3>Student Activity</h3>
          <img src={tedxImg} alt="TEDx Event" />
          <p>
            Participated in TEDx events, gaining exposure to idea sharing,
            professional events, and public speaking environments.
          </p>
        </div>

        <div className="activity-card">
          <h3>Conferences</h3>
          <p>
            No formal participation in conferences or competitions yet,
            but interested in joining future academic and professional events.
          </p>
        </div>

      </div>

      <div className="hobbies-section">
        <h3>Hobbies</h3>
        <ul>
          <li>💪 Gym & Fitness</li>
          <li>📚 Learning New Skills</li>
        </ul>
      </div>

      <div className="video-section">
        <h3>Introduction Video</h3>
        <div className="video-placeholder">
          <span>🎥 Introduction video will be added here</span>
        </div>
      </div>

    </div>
  );
}
