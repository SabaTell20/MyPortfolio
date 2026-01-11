import React from "react";
import {
  FaGraduationCap,
  FaBook,
  FaProjectDiagram,
  FaUniversity,
  FaLaptopCode,
  FaQuestionCircle
} from "react-icons/fa";
import "./AcademicLinks.css";

export default function AcademicLinks() {
  const links = [
    {
      name: "Udemy",
      description: "Used for learning IT and project management skills through structured online courses.",
      url: "https://www.udemy.com",
      icon: <FaLaptopCode />
    },
    {
      name: "IEEE Xplore",
      description: "Used for accessing reliable academic research papers in information technology and engineering.",
      url: "https://ieeexplore.ieee.org",
      icon: <FaUniversity />
    },
    {
      name: "Mermaid",
      description: "Used for creating UML diagrams, flowcharts, and system diagrams using code-based syntax.",
      url: "https://mermaid.js.org",
      icon: <FaProjectDiagram />
    },
    {
      name: "Project Management Institute (PMI)",
      description: "Used as a reference for project management standards, concepts, and best practices.",
      url: "https://www.pmi.org",
      icon: <FaGraduationCap />
    },
    {
      name: "Coursera",
      description: "Used for academic-style courses in IT, business, and project management.",
      url: "https://www.coursera.org",
      icon: <FaBook />
    },
    {
      name: "Stack Overflow",
      description: "Used for solving programming and technical problems during development and learning.",
      url: "https://stackoverflow.com",
      icon: <FaQuestionCircle />
    }
  ];

  return (
    <div className="academic-wrapper">
      <h2 className="page-title">Academic Links</h2>

      <div className="academic-grid">
        {links.map((item, index) => (
          <div className="academic-card" key={index}>
            <div className="academic-icon">{item.icon}</div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <a href={item.url} target="_blank" rel="noreferrer">
              Visit Website
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
