import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";

import { Routes, Route } from "react-router-dom";

import Home from "./Home.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import CoursePlayer from "./pages/CoursePlayer.jsx";
import Quiz from "./pages/Quiz.jsx";
import MyCourses from "./pages/MyCourses.jsx";
import Profile from "./pages/Profile.jsx";
import Certificate from "./pages/Certificate.jsx";
import StudentLogin from "./pages/StudentLogin.jsx";
import StudentSignup from "./pages/StudentSignup.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import InstructorDashboard from "./pages/InstructorDashboard.jsx";

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <Sidebar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/courses" element={<Courses />} />
          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/player/:id" element={<CoursePlayer />} />
          <Route path="/quiz/:id" element={<Quiz />} />
          <Route path="/certificate/:id" element={<Certificate />} />

          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/login" element={<StudentLogin />} />
          <Route path="/signup" element={<StudentSignup />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/instructor" element={<InstructorDashboard />} />
        </Routes>
      </main>
    </div>
  );
}
