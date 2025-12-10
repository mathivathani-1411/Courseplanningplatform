import "./pages.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Profile() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName") || "Student";
    const storedEmail = localStorage.getItem("userEmail") || "Not Available";
    const storedJoinDate =
      localStorage.getItem("joinDate") ||
      new Date().toLocaleDateString();

    setName(storedName);
    setEmail(storedEmail);

    // save join date only once
    if (!localStorage.getItem("joinDate")) {
      localStorage.setItem("joinDate", storedJoinDate);
    }

    setJoined(storedJoinDate);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <div className="page profile-center">
      <h1 className="profile-title">Profile</h1>

      <div className="profile-card big-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="User"
          className="profile-img"
        />

        <h2 className="profile-name">{name}</h2>
        <p className="profile-email">{email}</p>

        <div className="profile-info-box">
          <p><strong>Joined:</strong> {joined}</p>
          <p><strong>Role:</strong> Student</p>
          <p><strong>Bio:</strong> Learning new skills every day!</p>
        </div>

        <div className="profile-btn-row">
          <button className="profile-btn primary" onClick={() => navigate("/mycourses")}>
            🎓 My Courses
          </button>

          <button className="profile-btn secondary" onClick={() => navigate("/edit-profile")}>
            ✏️ Edit Profile
          </button>

          <button className="profile-btn danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
