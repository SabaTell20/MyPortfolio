import {
  FaHome,
  FaTasks,
  FaTools,
  FaBookOpen,
  FaUsers,
  FaLink,
  FaEnvelope,
  FaGraduationCap
} from "react-icons/fa";
import "./Sidebar.css";

export default function Sidebar({ setPage }) {
  const menuItems = [
    { id: "home", label: "Home", icon: <FaHome /> },
    { id: "assignments", label: "Assignments", icon: <FaTasks /> },
    { id: "skills", label: "Skills", icon: <FaTools /> },
    { id: "reflections", label: "Reflections", icon: <FaBookOpen /> },
    { id: "activities", label: "Activities", icon: <FaUsers /> },
    { id: "academic", label: "Academic Links", icon: <FaLink /> },
    { id: "contact", label: "Contact", icon: <FaEnvelope /> }
  ];

  return (
    <aside className="sidebar">
      {/* Header */}
      <div className="sidebar-header">
        <div className="sidebar-avatar">
          <FaGraduationCap />
        </div>
        <h1 className="sidebar-name">Saba Tell</h1>
        <p className="sidebar-subtitle">University of Jordan</p>
      </div>

      {/* Navigation */}
      <nav className="sidebar-menu">
        {menuItems.map(item => (
          <button
            key={item.id}
            className="sidebar-item"
            onClick={() => setPage(item.id)}
          >
            <span className="icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <p>Project Management Portfolio</p>
        <span>2025 / 2026</span>
      </div>
    </aside>
  );
}
