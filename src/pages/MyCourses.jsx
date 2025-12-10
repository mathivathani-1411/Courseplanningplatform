import "./pages.css";

const myCoursesDemo = [
  { id: 1, title: "Web Development Bootcamp", progress: 80 },
  { id: 2, title: "Python Programming", progress: 40 },
  { id: 3, title: "Data Science with AI", progress: 20 }
];

export default function MyCourses() {
  return (
    <div className="page">
      <h1>My Courses</h1>

      <div className="course-grid">
        {myCoursesDemo.map((course) => (
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="progress-text">{course.progress}% completed</p>
          </div>
        ))}
      </div>
    </div>
  );
}
