import "./pages.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");
    const savedName = localStorage.getItem("userName");

    if (email === savedEmail && password === savedPassword) {
      alert("Login successful!");

      // ⭐ Store user session (Name + Email)
      localStorage.setItem("loggedInUser", savedName || "Student");
      localStorage.setItem("loggedInEmail", savedEmail);

      // Redirect to profile
      navigate("/profile");
    } else {
      alert("❌ Incorrect email or password");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Student Login</h1>

        <form className="auth-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="auth-text">
          Don’t have an account? <a href="/signup">Signup</a>
        </p>
      </div>
    </div>
  );
}
