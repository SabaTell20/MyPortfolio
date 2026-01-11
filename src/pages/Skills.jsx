import React from "react";
import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGithub,
  FaFileWord,
  FaFilePowerpoint,
  FaFileExcel,
  FaDatabase,
  FaPalette,
  FaChartBar,
  FaPhp,
  FaAndroid
} from "react-icons/fa";

export default function Skills() {
  return (
    <div className="skills-wrapper">

      {/* Technical Skills */}
      <h2 className="section-title">Technical Skills</h2>

      <div className="tech-grid">

        <div className="tech-card"><FaHtml5 /> <span>HTML</span><small>Good</small></div>
        <div className="tech-card"><FaCss3Alt /> <span>CSS</span><small>Basic</small></div>
        <div className="tech-card"><FaReact /> <span>React</span><small>Intermediate</small></div>
        <div className="tech-card"><FaGithub /> <span>GitHub</span><small>Basic</small></div>
        <div className="tech-card"><FaFileWord /> <span>Word</span><small>Advanced</small></div>
        <div className="tech-card"><FaFilePowerpoint /> <span>PowerPoint</span><small>Advanced</small></div>
        <div className="tech-card"><FaFileExcel /> <span>Excel</span><small>Advanced</small></div>
        <div className="tech-card"><FaDatabase /> <span>SQL / DB</span><small>Basic</small></div>
        <div className="tech-card"><FaPalette /> <span>Canva</span><small>Intermediate</small></div>
        <div className="tech-card"><FaChartBar /> <span>Power BI</span><small>Basic</small></div>
        <div className="tech-card"><FaPhp /> <span>PHP</span><small>Basic</small></div>
        <div className="tech-card"><FaAndroid /> <span>Android Studio</span><small>Basic</small></div>

      </div>

<h2 className="section-title">Soft Skills</h2>

<div className="soft-grid-modern">
  <div className="soft-card">🗣 Communication</div>
  <div className="soft-card">⭐ Leadership</div>
  <div className="soft-card">⏰ Time Management</div>
  <div className="soft-card">📌 Responsibility</div>
  <div className="soft-card">🔄 Adaptability</div>
  <div className="soft-card">💪 Work Ethic</div>
  <div className="soft-card">🤝 Teamwork</div>
</div>



    </div>
  );
}
