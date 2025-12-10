import "./pages.css";
import { useParams, Link } from "react-router-dom";

import imgAdvancedExcel from "../assets/image/advanced-excel-powerbi.jpeg";
import imgCppDsa from "../assets/image/cpp-dsa.jpeg";
import imgCloudComputing from "../assets/image/cloud-computing.jpeg";
import imgDataScience from "../assets/image/data-science.jpeg";
import imgDownload from "../assets/image/download.jpg";
import imgFullStack from "../assets/image/full-stack.png";
import imgJavaProgramming from "../assets/image/java-programming.jpeg";
import imgWebDevelopment from "../assets/image/web-development.jpeg";

/* Extra remote images */
const imgML =
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80";
const imgFlutter =
  "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80";
const imgUiUx =
  "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=800&q=80";
const imgCyber =
  "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=800&q=80";

/* All 12 course details */
const courseData = {
  1: {
    title: "Web Development Bootcamp",
    image: imgWebDevelopment,
    description: "Learn HTML, CSS, JavaScript, and build responsive websites.",
    instructor: "John Adams",
    duration: "6 Weeks",
    lessons: [
      "Introduction to Web Development",
      "HTML Basics",
      "CSS Styling",
      "JavaScript Essentials",
      "Responsive Design"
    ]
  },
  2: {
    title: "Python Programming",
    image: imgDownload,
    description: "Master Python programming through hands-on projects.",
    instructor: "Emily Carter",
    duration: "5 Weeks",
    lessons: [
      "Python Basics",
      "Data Types & Variables",
      "Loops & Conditions",
      "Functions",
      "Mini Project"
    ]
  },
  3: {
    title: "Data Science with AI",
    image: imgDataScience,
    description: "Learn AI, data processing, and machine learning tools.",
    instructor: "Michael Ross",
    duration: "8 Weeks",
    lessons: [
      "Data Analysis",
      "Numpy & Pandas",
      "Data Visualization",
      "AI Concepts",
      "ML Algorithms"
    ]
  },
  4: {
    title: "Full-Stack MERN Development",
    image: imgFullStack,
    description: "Master MongoDB, Express, React, and Node.js.",
    instructor: "Sophia Turner",
    duration: "10 Weeks",
    lessons: [
      "JavaScript Refresher",
      "Frontend with React",
      "Backend with Node & Express",
      "MongoDB Database",
      "Final MERN Project"
    ]
  },
  5: {
    title: "Machine Learning Mastery",
    image: imgML,
    description: "Train ML models and understand ML algorithms.",
    instructor: "David Lee",
    duration: "7 Weeks",
    lessons: [
      "ML Basics",
      "Supervised Learning",
      "Unsupervised Learning",
      "Model Evaluation",
      "ML Project"
    ]
  },
  6: {
    title: "Mobile App Development with Flutter",
    image: imgFlutter,
    description: "Build Android & iOS apps using Flutter.",
    instructor: "Grace Miller",
    duration: "6 Weeks",
    lessons: [
      "Dart Basics",
      "Flutter Widgets",
      "State Management",
      "Navigation",
      "Final App Build"
    ]
  },
  7: {
    title: "UI/UX Design Essentials",
    image: imgUiUx,
    description: "Learn design principles, wireframes, and prototyping.",
    instructor: "Olivia Williams",
    duration: "4 Weeks",
    lessons: [
      "Design Basics",
      "Typography & Color",
      "Wireframing",
      "Figma Basics",
      "Prototyping"
    ]
  },
  8: {
    title: "Cybersecurity & Ethical Hacking",
    image: imgCyber,
    description: "Learn ethical hacking tools and cyber defense techniques.",
    instructor: "Brian Cooper",
    duration: "8 Weeks",
    lessons: [
      "Cybersecurity Basics",
      "Networks",
      "Security Tools",
      "Vulnerability Testing",
      "Ethical Hacking Project"
    ]
  },
  9: {
    title: "Java Programming",
    image: imgJavaProgramming,
    description: "Master Java OOP and backend development.",
    instructor: "Anna Johnson",
    duration: "6 Weeks",
    lessons: [
      "Java Syntax",
      "OOP Concepts",
      "Collections",
      "Exception Handling",
      "Java Projects"
    ]
  },
  10: {
    title: "Cloud Computing with AWS",
    image: imgCloudComputing,
    description: "Learn AWS services and deploy cloud applications.",
    instructor: "Robert Hill",
    duration: "6 Weeks",
    lessons: [
      "AWS Basics",
      "EC2, S3 & Lambda",
      "IAM & Security",
      "Cloud Deployment",
      "Final AWS Project"
    ]
  },
  11: {
    title: "C++ DSA Masterclass",
    image: imgCppDsa,
    description: "Learn C++ and master Data Structures & Algorithms.",
    instructor: "Kevin Smith",
    duration: "9 Weeks",
    lessons: [
      "C++ Basics",
      "Arrays & Strings",
      "Linked Lists",
      "Trees & Graphs",
      "Dynamic Programming"
    ]
  },
  12: {
    title: "Advanced Excel & Power BI",
    image: imgAdvancedExcel,
    description: "Analyze data and build dashboards using Power BI.",
    instructor: "Sarah Wilson",
    duration: "4 Weeks",
    lessons: [
      "Excel Advanced Functions",
      "Data Cleaning",
      "Pivot Tables",
      "Power BI Basics",
      "Dashboard Project"
    ]
  }
};

export default function CourseDetails() {
  const { id } = useParams();
  const course = courseData[id];

  if (!course) {
    return (
      <div className="page">
        <h1>Course Not Found</h1>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{course.title}</h1>

      <div className="course-details-container">
        <img className="course-img" src={course.image} alt={course.title} />

        <div className="course-info">
          <p>
            <strong>Description:</strong> {course.description}
          </p>
          <p>
            <strong>Instructor:</strong> {course.instructor}
          </p>
          <p>
            <strong>Duration:</strong> {course.duration}
          </p>

          <Link to={`/player/${id}`} className="btn">
            ▶ Start Course Player
          </Link>
          <Link to={`/quiz/${id}`} className="btn quiz-btn">
            📝 Take Quiz
          </Link>
        </div>
      </div>

      <div className="lessons-section">
        <h3>Course Lessons</h3>
        <ul>
          {course.lessons.map((lesson, index) => (
            <li key={index}>📌 {lesson}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
