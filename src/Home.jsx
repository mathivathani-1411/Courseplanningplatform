import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to <span>Course Learning Platform</span></h1>
          <p>Your journey to learn starts here.</p>

          <div className="hero-buttons">
            <Link to="/courses" className="btn-primary">Browse Courses</Link>
            <Link to="/login" className="btn-secondary">Get Started</Link>
          </div>
        </div>
      </section>

      

      
    </div>
  );
}
