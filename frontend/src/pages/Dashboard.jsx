import { useEffect, useState } from "react";
import "../style/dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    students: 0,
    employees: 0,
    courses: 0,
    payments: 0
  });

  useEffect(() => {
    // USERS = STUDENTS
    fetch("http://localhost:8080/v1/users")
      .then(res => res.json())
      .then(d => setData(prev => ({ ...prev, students: d.length })))
      .catch(err => console.log("Users error:", err));

    // EMPLOYEES
    fetch("http://localhost:8080/v1/employees")
      .then(res => res.json())
      .then(d => setData(prev => ({ ...prev, employees: d.length })))
      .catch(err => console.log("Employees error:", err));

    // COURSES
    fetch("http://localhost:8080/v1/courses")
      .then(res => res.json())
      .then(d => setData(prev => ({ ...prev, courses: d.length })))
      .catch(err => console.log("Courses error:", err));

    // PAYMENTS (CHECK NAME: feepayments)
    fetch("http://localhost:8080/v1/fees")
      .then(res => res.json())
      .then(d => setData(prev => ({ ...prev, payments: d.length })))
      .catch(err => console.log("Payments error:", err));

  }, []);

  return (
  <div className="dashboard-container">
    <div className="header-row">
  <h1>Students</h1>
<button
  className="back-btn"
  onClick={() => navigate("/")}
>
  🏠 Home
</button>
</div>

    <h1 className="dashboard-title">Dashboard</h1>

    <div className="cards">
      <div className="card">
        <p>TOTAL STUDENTS</p>
        <h2>{data.students}</h2>
      </div>

      <div className="card">
        <p>EMPLOYEES</p>
        <h2>{data.employees}</h2>
      </div>

      <div className="card">
        <p>COURSES</p>
        <h2>{data.courses}</h2>
      </div>

      <div className="card">
        <p>FEE RECORDS</p>
        <h2>{data.payments}</h2>
      </div>
    </div>

    <div className="approval-box">
      <h3>⏳ Pending Student Approvals</h3>
      <p>No pending approvals 🎉</p>
    </div>

  </div>
);
}

export default Dashboard;