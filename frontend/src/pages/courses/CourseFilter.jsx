import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/courses.css";

function CourseFilter() {

  const navigate = useNavigate();

  const [stream, setStream] = useState("");
  const [name, setName] = useState("");
  const [courses, setCourses] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const BASE_URL = "http://localhost:8080/v1/courses";

  // 🔍 SEARCH
  const handleSearch = () => {

    fetch(`${BASE_URL}/search?name=${name}&stream=${stream}`)

      .then(res => {

        if (!res.ok) {
          throw new Error("Search failed");
        }

        return res.json();

      })

      .then(data => {

        console.log("API RESPONSE:", data);

        // ✅ Prevent map error
        setCourses(Array.isArray(data) ? data : []);

      })

      .catch((err) => {

        console.log(err);

        setCourses([]);

        alert("Search failed");

      });

  };

  // 🗑 DELETE
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    fetch(`${BASE_URL}/${id}`, {

      method: "DELETE"

    })

      .then(res => {

        if (!res.ok) {
          throw new Error();
        }

        alert("Deleted successfully");

        handleSearch();

      })

      .catch(() => {

        alert("Delete failed");

      });

  };

  // ✏️ START EDIT
  const handleEdit = (course) => {

    setEditId(course.course_id);

    setEditData(course);

  };

  // ✍️ INPUT CHANGE
  const handleChange = (e) => {

    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    });

  };

  // 💾 SAVE UPDATE
  const handleSave = () => {

    fetch(`${BASE_URL}/${editId}`, {

      method: "PATCH",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(editData)

    })

      .then(res => {

        if (!res.ok) {
          throw new Error();
        }

        alert("Updated successfully");

        setEditId(null);

        handleSearch();

      })

      .catch(() => {

        alert("Update failed");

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

          <button onClick={() => navigate("/courses/add")}>
            Add Course
          </button>

          <button className="active-btn">
            Filter
          </button>

        </div>

        {/* TITLE */}
        <h1>Filter Courses</h1>

        {/* SEARCH */}
        <div className="course-actions">

          <input
            placeholder="Course Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Stream"
            value={stream}
            onChange={(e) => setStream(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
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
              <th>ACTIONS</th>
            </tr>

          </thead>

          <tbody>

            {!Array.isArray(courses) || courses.length === 0 ? (

              <tr>
                <td colSpan="7" className="no-data">
                  No courses found
                </td>
              </tr>

            ) : (

              courses.map((c) => (

                <tr key={c.course_id}>

                  <td>{c.course_id}</td>

                  {/* COURSE NAME */}
                  <td>
                    {editId === c.course_id ? (
                      <input
                        name="course_name"
                        value={editData.course_name || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      c.course_name
                    )}
                  </td>

                  {/* STREAM */}
                  <td>
                    {editId === c.course_id ? (
                      <input
                        name="stream"
                        value={editData.stream || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      c.stream
                    )}
                  </td>

                  {/* DURATION */}
                  <td>
                    {editId === c.course_id ? (
                      <input
                        name="duration"
                        value={editData.duration || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      c.duration
                    )}
                  </td>

                  {/* FEES */}
                  <td>
                    {editId === c.course_id ? (
                      <input
                        name="fees"
                        value={editData.fees || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      c.fees
                    )}
                  </td>

                  {/* DESCRIPTION */}
                  <td>
                    {editId === c.course_id ? (
                      <input
                        name="description"
                        value={editData.description || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      c.description
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td>

                    {editId === c.course_id ? (

                      <button onClick={handleSave}>
                        Save
                      </button>

                    ) : (

                      <button onClick={() => handleEdit(c)}>
                        Edit
                      </button>

                    )}

                    <button onClick={() => handleDelete(c.course_id)}>
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default CourseFilter;