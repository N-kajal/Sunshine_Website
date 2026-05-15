import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/students.css";

function StudentFilter() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);

  const BASE_URL = "http://localhost:8080/v1/users";

  // 🔍 SEARCH STUDENTS
  const handleSearch = () => {

    if (!name.trim()) {
      alert("Enter student name");
      return;
    }

    fetch(`${BASE_URL}/search/${name}`)
      .then(res => {

        if (!res.ok) {
          throw new Error("Search failed");
        }

        return res.json();
      })

      .then(data => {

        // ✅ Prevent map error
        setStudents(Array.isArray(data) ? data : []);

      })

      .catch((err) => {
        console.log(err);
        setStudents([]);
        alert("Search failed");
      });
  };

  return (
    <div className="student-page">

      {/* CONTENT */}
      <div className="student-content">

        {/* TOP BUTTONS */}
        <div className="student-actions">

          <button onClick={() => navigate("/students")}>
            All Students
          </button>

          <button onClick={() => navigate("/students/add")}>
            Add Student
          </button>

          <button className="active-btn">
            Filter
          </button>

        </div>

        {/* TITLE */}
        <h1>Search Students</h1>

        {/* SEARCH BOX */}
        <div className="student-actions">

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
          </button>

        </div>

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

            {!Array.isArray(students) || students.length === 0 ? (

              <tr>
                <td colSpan="5" className="no-data">
                  No results
                </td>
              </tr>

            ) : (

              students.map((s) => (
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

export default StudentFilter;