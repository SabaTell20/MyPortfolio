import React from "react";
import "./Assignments.css";
import { FaFilePdf, FaFilePowerpoint } from "react-icons/fa";

export default function Assignments() {
  return (
    <div className="assignments-wrapper">

      {/* Assignment 1 - Real Report */}
      <div className="assignment-card">
        <h3>IT Infrastructure and System Development</h3>
        <p className="type">Group Report</p>
        <p className="desc">
          A comprehensive report discussing IT infrastructure components, system development,
          SDLC alignment, governance frameworks, and real-world examples.
        </p>
        <p className="meta">Tools: Word, PDF</p>
        <p className="meta">Group Project</p>

        <a href="/Project management.pdf" download className="download-btn">
          <FaFilePdf /> Download Report
        </a>
      </div>

      {/* Assignment 2 - Real Presentation */}
      <div className="assignment-card">
        <h3>IT Infrastructure & System Development – Presentation</h3>
        <p className="type">Group Presentation</p>
        <p className="desc">
          A visual presentation summarizing key concepts of IT infrastructure, SDLC,
          IT governance frameworks, and best practices.
        </p>
        <p className="meta">Tools: PowerPoint</p>
        <p className="meta">Group Project</p>

        <a
          href="/IT_Infrastructure_Modern_Elegant_Final (1) (1).pptx"
          download
          className="download-btn"
        >
          <FaFilePowerpoint /> Download Slides
        </a>
      </div>

      {/* Dummy Assignment 3 */}
      <div className="assignment-card">
        <h3>Project Risk Management Case Study</h3>
        <p className="type">Individual Report</p>
        <p className="desc">
          An analysis of common project risks, including scope creep, budget issues,
          and risk mitigation strategies.
        </p>
        <p className="meta">Tools: Word</p>
        <p className="meta">Individual</p>

        <span className="placeholder">Sample Assignment</span>
      </div>

      {/* Dummy Assignment 4 */}
      <div className="assignment-card">
        <h3>Agile Project Planning Overview</h3>
        <p className="type">Individual Presentation</p>
        <p className="desc">
          An overview of Agile project management principles, sprint planning,
          and team collaboration techniques.
        </p>
        <p className="meta">Tools: PowerPoint</p>
        <p className="meta">Individual</p>

        <span className="placeholder">Sample Assignment</span>
      </div>

    </div>
  );
}
