import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/employees.css";

function AddEmployee() {

  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    fullName: "",
    emailId: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    gender: "",
    employmentType: "",
    status: ""
  });

  const BASE_URL = "http://localhost:8080/v1/employees";

  // INPUT CHANGE
  const handleChange = (e) => {

    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });

  };

  // SAVE EMPLOYEE
  const handleSubmit = (e) => {

    e.preventDefault();

    fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(employee)
    })

      .then(res => {

        if (!res.ok) {
          throw new Error();
        }

        return res.json();
      })

      .then(() => {
        alert("Employee added successfully!");
        navigate("/employees");
      })

      .catch(() => {
        alert("Failed to add employee");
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

          <button className="active-btn">
            Add Employee
          </button>

          <button onClick={() => navigate("/employees/filter")}>
            Filter
          </button>

        </div>

        {/* TITLE */}
        <h1>Add Employee</h1>

        {/* FORM */}
        <form className="employee-form" onSubmit={handleSubmit}>

          <input
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            name="emailId"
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
            name="department"
            placeholder="Department"
            onChange={handleChange}
            required
          />

          <input
            name="designation"
            placeholder="Designation"
            onChange={handleChange}
            required
          />

          <input
            name="salary"
            placeholder="Salary"
            onChange={handleChange}
            required
          />

          <input
            name="gender"
            placeholder="Gender"
            onChange={handleChange}
            required
          />

          <input
            name="employmentType"
            placeholder="Employment Type"
            onChange={handleChange}
            required
          />

          <input
            name="status"
            placeholder="Status"
            onChange={handleChange}
            required
          />

          <button type="submit">
            Save Employee
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddEmployee;