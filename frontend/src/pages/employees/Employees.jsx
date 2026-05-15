import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/employees.css";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8080/v1/employees";

  const fetchEmployees = () => {
    fetch(BASE_URL)
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(() => alert("Failed to fetch employees"));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="employee-page">

      {/* SIDEBAR 
      <div className="sidebar">
        <h2>EduStaff</h2>
        <a href="/">Dashboard</a>
        <a href="/students">Students</a>
        <a href="/employees" className="active">Employees</a>
        <a href="/courses">Courses</a>
        <a href="/payments">Payments</a>
      </div> */}

      {/* CONTENT */}
      <div className="employee-content">

        <div className="employee-header">
          <h1>Employees</h1>
        </div>

        {/* ACTION BUTTONS */}
        <div className="employee-actions">
          <button className="active-btn" onClick={() => navigate("/employees")}>
            All Employees
          </button>
          <button onClick={() => navigate("/employees/add")}>
            Add Employee
          </button>
          <button onClick={() => navigate("/employees/filter")}>
            Filter
          </button>
        </div>

       

      

        {/* TABLE */}
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>DEPARTMENT</th>
              <th>SALARY</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No employees found
                </td>
              </tr>
            ) : (
              employees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.fullName}</td>
                  <td>{emp.emailId}</td>
                  <td>{emp.department}</td>
                  <td>{emp.salary}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Employees;