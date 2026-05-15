import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/courses.css";

function AddCourse() {

  const navigate = useNavigate();

  const [course, setCourse] = useState({
    course_name: "",
    duration: "",
    fees: "",
    description: "",
    stream: ""
  });

  const BASE_URL = "http://localhost:8080/v1/courses";

  // INPUT CHANGE
  const handleChange = (e) => {

    setCourse({
      ...course,
      [e.target.name]: e.target.value
    });

  };

  // SAVE COURSE
  const handleSubmit = (e) => {

    e.preventDefault();

    fetch(BASE_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(course)

    })

      .then(res => {

        if (!res.ok) {
          throw new Error();
        }

        return res.json();

      })

      .then(() => {

        alert("Course added!");

        navigate("/courses");

      })

      .catch(() => {

        alert("Failed to add course");

      });

  };

  return (

    <div className="course-page">

      <div className="course-content">

        {/* TOP BUTTONS */}
        <div className="course-actions">

          <button onClick={() => navigate("/courses")}>
            All Courses
          </button>

          <button className="active-btn">
            Add Course
          </button>

          <button onClick={() => navigate("/courses/filter")}>
            Filter
          </button>

        </div>

        {/* TITLE */}
        <h1>Add Course</h1>

        {/* FORM */}
        <form className="course-form" onSubmit={handleSubmit}>

          <input
            name="course_name"
            placeholder="Course Name"
            onChange={handleChange}
            required
          />

          <input
            name="stream"
            placeholder="Stream"
            onChange={handleChange}
            required
          />

          <input
            name="duration"
            placeholder="Duration"
            onChange={handleChange}
            required
          />

          <input
            name="fees"
            placeholder="Fees"
            onChange={handleChange}
            required
          />

          <input
            name="description"
            placeholder="Description"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Save Course
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddCourse;