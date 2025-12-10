import "./pages.css";

export default function AdminDashboard() {
  const users = [
    {
      id: 1,
      name: "Mathi Vathani",
      email: "mathivathanimanivel@gmail.com",
      joined: "2024-02-10"
    },
    { id: 2, name: "Student User", email: "student@gmail.com", joined: "2024-02-11" },
    { id: 3, name: "Aadhira", email: "aadhira@gmail.com", joined: "2024-02-12" }
  ];

  const courses = [
    { id: 1, title: "Web Development Bootcamp", students: 45 },
    { id: 2, title: "Python Programming", students: 30 },
    { id: 3, title: "Data Science with AI", students: 20 },
    { id: 4, title: "Machine Learning Mastery", students: 15 }
  ];

  const recentEnrollments = [
    { id: 1, student: "Mathi Vathani", course: "Python Programming", date: "2024-02-12" },
    {
      id: 2,
      student: "Student User",
      course: "Web Development Bootcamp",
      date: "2024-02-11"
    },
    { id: 3, student: "Aadhira", course: "Data Science with AI", date: "2024-02-10" }
  ];

  const activityLogs = [
    "Admin approved a new course",
    "New user registered: Aadhira",
    "Course deleted: Old React Course",
    "System backup completed successfully"
  ];

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>
      <p>Manage users, courses, analytics, and system activity.</p>

      <div className="admin-stats-row">
        <div className="admin-card">
          <h2>👤 {users.length}</h2>
          <p>Total Users</p>
        </div>
        <div className="admin-card">
          <h2>📚 {courses.length}</h2>
          <p>Total Courses</p>
        </div>
        <div className="admin-card">
          <h2>📝 {recentEnrollments.length}</h2>
          <p>Recent Enrollments</p>
        </div>
        <div className="admin-card">
          <h2>⚙️ 5</h2>
          <p>System Events</p>
        </div>
      </div>

      <div className="admin-table-card">
        <h2>Recent Enrollments</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student</th>
              <th>Course</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentEnrollments.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.student}</td>
                <td>{e.course}</td>
                <td>{e.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-table-card">
        <h2>User Management</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Joined</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.joined}</td>
                <td>
                  <button className="table-btn delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-table-card">
        <h2>Course Management</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Course</th>
              <th>Enrolled</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.title}</td>
                <td>{c.students}</td>
                <td>
                  <button className="table-btn approve">Approve</button>
                  <button className="table-btn delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-table-card">
        <h2>System Activity Logs</h2>
        <ul>
          {activityLogs.map((log, index) => (
            <li key={index}>✔ {log}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
