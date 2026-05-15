import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080/v1/courses";

  const fetchCourses = () => {
    fetch(BASE_URL)
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(() => alert("Failed to fetch courses"));
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="course-page">

      {/* SIDEBAR 
      <div className="sidebar">
        <h2>EduStaff</h2>
        <a href="/">Dashboard</a>
        <a href="/students">Students</a>
        <a href="/employees">Employees</a>
        <a href="/courses" className="active">Courses</a>
        <a href="/payments">Payments</a>
      </div> */}

      {/* CONTENT */}
      <div className="course-content">

        <div className="course-header">
          <h1>Courses</h1>
         
        </div>

        {/* BUTTONS */}
        <div className="course-actions">
          <button className="active-btn" onClick={() => navigate("/courses")}>
            All Courses
          </button>
          <button onClick={() => navigate("/courses/add")}>
            Add Course
          </button>
          <button onClick={() => navigate("/courses/filter")}>
            Filter
          </button>
        </div>

        

        {/* TABLE */}
        <table className="course-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>STREAM</th>
              <th>DURATION</th>
              <th>FEES</th>
              <th>DESCRIPTION</th>
            </tr>
          </thead>

          <tbody>
            {courses.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  No courses found
                </td>
              </tr>
            ) : (
              courses.map(c => (
                <tr key={c.course_id}>
                  <td>{c.course_id}</td>
                  <td>{c.course_name}</td>
                  <td>{c.stream}</td>
                  <td>{c.duration}</td>
                  <td>{c.fees}</td>
                  <td>{c.description}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Courses;