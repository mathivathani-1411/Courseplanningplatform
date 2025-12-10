import "./pages.css";
import { Link } from "react-router-dom";

import imgAdvancedExcel from "../assets/image/advanced-excel-powerbi.jpeg";
import imgCppDsa from "../assets/image/cpp-dsa.jpeg";
import imgCloudComputing from "../assets/image/cloud-computing.jpeg";
import imgDataScience from "../assets/image/data-science.jpeg";
import imgDownload from "../assets/image/download.jpg";
import imgFullStack from "../assets/image/full-stack.png";
import imgJavaProgramming from "../assets/image/java-programming.jpeg";
import imgWebDevelopment from "../assets/image/web-development.jpeg";

/* 12 courses */
const courses = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    image: imgWebDevelopment,
    description: "Learn HTML, CSS, JavaScript and build real websites."
  },
  {
    id: 2,
    title: "Python Programming",
    image: imgDownload,
    description: "Master Python from basics to advanced concepts."
  },
  {
    id: 3,
    title: "Data Science with AI",
    image: imgDataScience,
    description: "Become a data expert using ML and AI tools."
  },
  {
    id: 4,
    title: "Full-Stack MERN Development",
    image: imgFullStack,
    description: "Build MERN stack apps with MongoDB, Express, React & Node."
  },
  {
    id: 5,
    title: "Machine Learning Mastery",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
    description: "Train ML models and understand core ML algorithms."
  },
  {
    id: 6,
    title: "Mobile App Development with Flutter",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
    description: "Create beautiful mobile apps for Android & iOS using Flutter."
  },
  {
    id: 7,
    title: "UI/UX Design Essentials",
    image:
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=800&q=80",
    description: "Design clean, modern interfaces using UX principles."
  },
  {
    id: 8,
    title: "Cybersecurity & Ethical Hacking",
    image:
      "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=800&q=80",
    description: "Learn ethical hacking, security tools and threat analysis."
  },
  {
    id: 9,
    title: "Java Programming",
    image: imgJavaProgramming,
    description: "Understand Java OOP concepts and backend systems."
  },
  {
    id: 10,
    title: "Cloud Computing with AWS",
    image: imgCloudComputing,
    description: "Deploy and scale apps using AWS services."
  },
  {
    id: 11,
    title: "C++ DSA Masterclass",
    image: imgCppDsa,
    description: "Master Data Structures & Algorithms using C++."
  },
  {
    id: 12,
    title: "Advanced Excel & Power BI",
    image: imgAdvancedExcel,
    description: "Analyze data and build dashboards with Excel & Power BI."
  }
];

export default function Courses() {
  return (
    <div className="page">
      <h1>All Courses</h1>

      <div className="course-grid">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <img src={course.image} alt={course.title} />
            <h3>{course.title}</h3>
            <p>{course.description}</p>

            <Link to={`/course/${course.id}`} className="enroll-btn">
              Enroll Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
