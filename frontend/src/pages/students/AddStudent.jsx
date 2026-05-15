import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/students.css";

function AddStudent() {

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    fullname: "",
    email: "",
    phone: "",
    courseEnrolled: ""
  });

  const BASE_URL = "http://localhost:8080/v1/users";

  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    })

      .then(res => {

        if (!res.ok) {
          throw new Error();
        }

        return res.json();
      })

      .then(() => {
        alert("Student added!");
        navigate("/students");
      })

      .catch(() => {
        alert("Failed to add student");
      });

  };

  return (

    <div className="student-page">

      <div className="student-content">

        {/* TOP BUTTONS */}
        <div className="student-actions">

          <button onClick={() => navigate("/students")}>
            All Students
          </button>

          <button className="active-btn">
            Add Student
          </button>

          <button onClick={() => navigate("/students/filter")}>
            Filter
          </button>

        </div>

        {/* TITLE */}
        <h1>Add Student</h1>

        {/* FORM */}
        <form className="student-form" onSubmit={handleSubmit}>

          <input
            name="fullname"
            placeholder="Name"
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
          />

          <input
            name="courseEnrolled"
            placeholder="Course"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Save Student
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddStudent;