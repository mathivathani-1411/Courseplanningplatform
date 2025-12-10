import "./Sidebar.css";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" end>
        <span>🏠</span> Home
      </NavLink>
      <NavLink to="/courses">
        <span>📚</span> Courses
      </NavLink>
      <NavLink to="/my-courses">
        <span>🎓</span> My Courses
      </NavLink>
      <NavLink to="/profile">
        <span>👤</span> Profile
      </NavLink>
      <NavLink to="/admin">
        <span>🛠</span> Admin
      </NavLink>
      <NavLink to="/instructor">
        <span>👩‍🏫</span> Instructor
      </NavLink>
    </aside>
  );
}
