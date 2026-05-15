import { NavLink } from "react-router-dom";
import "../style/navigation.css";

function Navigation() {
  return (
    <div className="sidebar">

      <h2>Sunshine</h2>

      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/students">Students</NavLink>
      <NavLink to="/employees">Employees</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/payments">Payments</NavLink>

    </div>
  );
}

export default Navigation;