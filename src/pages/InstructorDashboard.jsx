import "./pages.css";
import { useState } from "react";

export default function InstructorDashboard() {
  const [lessons, setLessons] = useState([]);
  const [lessonTitle, setLessonTitle] = useState("");

  const addLesson = () => {
    if (!lessonTitle.trim()) return;
    setLessons((prev) => [
      ...prev,
      { id: prev.length + 1, title: lessonTitle }
    ]);
    setLessonTitle("");
  };

  return (
    <div className="page instructor-page">
      <h1 className="title">Instructor Dashboard</h1>
      <p className="subtitle">
        Upload lessons, manage content and view student engagement.
      </p>

      <div className="stats-container">
        <div className="stat-card stat-blue">
          <span className="stat-icon">📘</span>
          <h2>5</h2>
          <p>Total Courses</p>
        </div>
        <div className="stat-card stat-purple">
          <span className="stat-icon">🎬</span>
          <h2>{lessons.length}</h2>
          <p>Lessons Uploaded</p>
        </div>
        <div className="stat-card stat-green">
          <span className="stat-icon">🎓</span>
          <h2>120</h2>
          <p>Students Enrolled</p>
        </div>
      </div>

      <div className="add-lesson-card">
        <h2>Add New Lesson</h2>
        <div className="add-lesson-row">
          <input
            type="text"
            placeholder="Lesson Title"
            value={lessonTitle}
            onChange={(e) => setLessonTitle(e.target.value)}
          />
          <button onClick={addLesson}>Add Lesson</button>
        </div>
      </div>

      <div className="lessons-list-card">
        <h2>Your Lessons</h2>
        {lessons.length === 0 ? (
          <p className="empty-text">No lessons uploaded yet.</p>
        ) : (
          <ul className="lesson-list">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="lesson-item">
                <span className="lesson-icon">📘</span>
                {lesson.title}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
