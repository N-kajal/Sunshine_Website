import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/employees.css";

function EmployeeFilter() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [employees, setEmployees] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const BASE_URL = "http://localhost:8080/v1/employees";

  // 🔍 SEARCH EMPLOYEES
  const handleSearch = () => {

    fetch(
      `${BASE_URL}/search?name=${name}&department=${department}`
    )

      .then(res => {

        if (!res.ok) {
          throw new Error("Search failed");
        }

        return res.json();
      })

      .then(data => {

        // ✅ Prevent map error
        setEmployees(Array.isArray(data) ? data : []);

      })

      .catch((err) => {
        console.log(err);
        setEmployees([]);
        alert("Search failed");
      });

  };

  // ✏️ START EDIT
  const handleEdit = (emp) => {
    setEditId(emp.id);
    setEditData(emp);
  };

  // 📝 HANDLE INPUT CHANGE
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

        alert("Employee updated!");

        setEditId(null);

        handleSearch();

      })

      .catch(() => {
        alert("Update failed");
      });

  };

  // 🗑 DELETE EMPLOYEE
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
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

  return (

    <div className="employee-page">

      <div className="employee-content">

        {/* TOP BUTTONS */}
        <div className="employee-actions">

          <button onClick={() => navigate("/employees")}>
            All Employees
          </button>

          <button onClick={() => navigate("/employees/add")}>
            Add Employee
          </button>

          <button className="active-btn">
            Filter
          </button>

        </div>

        {/* TITLE */}
        <h1>Filter Employees</h1>

        {/* SEARCH */}
        <div className="employee-actions">

          <input
            placeholder="Search by Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Search by Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <button onClick={handleSearch}>
            Search
          </button>

        </div>

        {/* TABLE */}
        <table className="employee-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>DEPARTMENT</th>
              <th>DESIGNATION</th>
              <th>SALARY</th>
              <th>ACTIONS</th>
            </tr>

          </thead>

          <tbody>

            {!Array.isArray(employees) || employees.length === 0 ? (

              <tr>
                <td colSpan="8" className="no-data">
                  No employees found
                </td>
              </tr>

            ) : (

              employees.map((emp) => (

                <tr key={emp.id}>

                  <td>{emp.id}</td>

                  {/* NAME */}
                  <td>
                    {editId === emp.id ? (
                      <input
                        name="fullName"
                        value={editData.fullName || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.fullName
                    )}
                  </td>

                  {/* EMAIL */}
                  <td>
                    {editId === emp.id ? (
                      <input
                        name="emailId"
                        value={editData.emailId || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.emailId
                    )}
                  </td>

                  {/* PHONE */}
                  <td>
                    {editId === emp.id ? (
                      <input
                        name="phone"
                        value={editData.phone || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.phone
                    )}
                  </td>

                  {/* DEPARTMENT */}
                  <td>
                    {editId === emp.id ? (
                      <input
                        name="department"
                        value={editData.department || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.department
                    )}
                  </td>

                  {/* DESIGNATION */}
                  <td>
                    {editId === emp.id ? (
                      <input
                        name="designation"
                        value={editData.designation || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.designation
                    )}
                  </td>

                  {/* SALARY */}
                  <td>
                    {editId === emp.id ? (
                      <input
                        name="salary"
                        value={editData.salary || ""}
                        onChange={handleChange}
                      />
                    ) : (
                      emp.salary
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td>

                    {editId === emp.id ? (

                      <button onClick={handleSave}>
                        Save
                      </button>

                    ) : (

                      <button onClick={() => handleEdit(emp)}>
                        Edit
                      </button>

                    )}

                    <button onClick={() => handleDelete(emp.id)}>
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

export default EmployeeFilter;