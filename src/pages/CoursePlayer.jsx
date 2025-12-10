import "./pages.css";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

const allCourses = {
  1: "Web Development Bootcamp",
  2: "Python Programming",
  3: "Data Science with AI",
  4: "Full-Stack MERN Development",
  5: "Machine Learning Mastery",
  6: "Mobile App Development with Flutter",
  7: "UI/UX Design Essentials",
  8: "Cybersecurity & Ethical Hacking",
  9: "Java Programming",
  10: "Cloud Computing with AWS",
  11: "C++ DSA Masterclass",
  12: "Advanced Excel & Power BI"
};

const lessonDatabase = {
  1: [
    { id: "1-1", title: "Intro & Overview", duration: "5:12", src: "/sample.mp4" },
    { id: "1-2", title: "HTML Basics", duration: "12:03", src: "/sample.mp4" },
    { id: "1-3", title: "CSS Fundamentals", duration: "22:45", src: "/sample.mp4" }
  ],
  2: [
    { id: "2-1", title: "Python Intro", duration: "7:10", src: "/sample.mp4" },
    { id: "2-2", title: "Variables & Types", duration: "14:00", src: "/sample.mp4" },
    { id: "2-3", title: "Functions", duration: "10:21", src: "/sample.mp4" }
  ]
};

function generateLessons(courseId) {
  return [
    { id: `${courseId}-1`, title: "Introduction", duration: "4:20", src: "/sample.mp4" },
    { id: `${courseId}-2`, title: "Core Concepts", duration: "10:30", src: "/sample.mp4" },
    { id: `${courseId}-3`, title: "Final Project", duration: "18:42", src: "/sample.mp4" }
  ];
}

export default function CoursePlayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const courseTitle = allCourses[id];
  const lessons = lessonDatabase[id] || generateLessons(id);

  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  const videoRef = useRef(null);

  useEffect(() => {
    setProgress(Number(localStorage.getItem(`progress_${id}`)) || 0);
    setCompleted(localStorage.getItem(`completed_${id}`) === "true");
  }, [id]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [current]);

  if (!courseTitle) {
    return (
      <div className="page">
        <h1>Course Not Found</h1>
      </div>
    );
  }

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Math.floor((v.currentTime / v.duration) * 100);
    setProgress(pct);
    localStorage.setItem(`progress_${id}`, pct);
  };

  const handleEnded = () => {
    if (current < lessons.length - 1) {
      setCurrent(current + 1);
    }
  };

  const markComplete = () => {
    setCompleted(true);
    localStorage.setItem(`completed_${id}`, "true");
    localStorage.setItem("completedCourse", courseTitle);
  };

  return (
    <div className="page">
      <h1>{courseTitle}</h1>

      <div className="player-container">
        <div className="video-column">
          <div className="video-card">
            <video
              ref={videoRef}
              className="video-player"
              controls
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
            >
              <source src={lessons[current].src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="player-controls">
              <button
                className="btn small"
                disabled={current === 0}
                onClick={() => setCurrent((c) => Math.max(0, c - 1))}
              >
                Prev
              </button>
              <button
                className="btn small"
                disabled={current === lessons.length - 1}
                onClick={() =>
                  setCurrent((c) => Math.min(lessons.length - 1, c + 1))
                }
              >
                Next
              </button>

              <div style={{ marginLeft: "auto", display: "flex", gap: "10px" }}>
                <button
                  className="btn small"
                  onClick={() => navigate(`/quiz/${id}`)}
                >
                  Take Quiz
                </button>
                <button
                  className="btn small"
                  onClick={() =>
                    completed
                      ? navigate(`/certificate/${id}`)
                      : alert("Complete the course to unlock certificate!")
                  }
                >
                  Certificate
                </button>
                <button className="btn small success" onClick={markComplete}>
                  Mark Complete
                </button>
              </div>
            </div>

            <div className="progress-line">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <p style={{ marginTop: 10 }}>
            Lesson {current + 1}: {lessons[current].title} •{" "}
            {lessons[current].duration}
          </p>
        </div>

        <aside className="lessons-column">
          <h3>Lessons</h3>
          <ul className="lessons-list">
            {lessons.map((lesson, idx) => (
              <li
                key={lesson.id}
                className={`lesson-item ${idx === current ? "active" : ""}`}
                onClick={() => setCurrent(idx)}
              >
                <span>
                  {idx + 1}. {lesson.title}
                </span>
                <span className="lesson-duration">{lesson.duration}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 12 }}>
            <p>
              <strong>Total Progress:</strong>
            </p>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="progress-text">{progress}% completed</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
