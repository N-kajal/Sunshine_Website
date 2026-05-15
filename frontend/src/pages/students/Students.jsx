  import { useEffect, useState } from "react";
  import { useNavigate } from "react-router-dom";
  import "../../style/students.css";

  function Students() {
    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    const BASE_URL = "http://localhost:8080/v1/users"; // ⚠️ your backend uses users

    const fetchStudents = () => {
      fetch(BASE_URL)
        .then(res => res.json())
        .then(data => setStudents(data))
        .catch(() => alert("Failed to fetch students"));
    };

    useEffect(() => {
      fetchStudents();
    }, []);

    return (
      <div className="student-page">

      {/* SIDEBAR 
        <div className="sidebar">
          <h2>EduStaff</h2>
          <a href="/">Dashboard</a>
          <a href="/students" className="active">Students</a>
          <a href="/employees">Employees</a>
          <a href="/courses">Courses</a>
          <a href="/payments">Payments</a>
        </div> */}


        {/* CONTENT */}
        <div className="student-content">

          <div className="student-header">
            <h1>Students</h1>
          
          </div>

          {/* BUTTONS */}
          <div className="student-actions">
            <button className="active-btn" onClick={() => navigate("/students")}>
              All Students
            </button>
            <button onClick={() => navigate("/students/add")}>
              Add Student
            </button>
            <button onClick={() => navigate("/students/filter")}>
              Filter
            </button>
          </div>

         x  

          {/* TABLE */}
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>COURSE</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-data">
                    No students found
                  </td>
                </tr>
              ) : (
                students.map(s => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.fullname}</td>
                    <td>{s.email}</td>
                    <td>{s.phone}</td>
                    <td>{s.courseEnrolled}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </div>
      </div>
    );
  }

  export default Students;