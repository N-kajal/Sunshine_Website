import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";

// STUDENTS
import Students from "./pages/students/Students";
import AddStudent from "./pages/students/AddStudent";
import StudentFilter from "./pages/students/StudentFilter";

// EMPLOYEES
import Employees from "./pages/employees/Employees";
import AddEmployee from "./pages/employees/AddEmployee";
import EmployeeFilter from "./pages/employees/EmployeeFilter";

// COURSES
import Courses from "./pages/courses/Courses";
import AddCourses from "./pages/courses/AddCourses";
import CourseFilter from "./pages/courses/CourseFilter";

// PAYMENTS
import Payments from "./pages/payments/Payments";
import AddPayment from "./pages/payments/AddPayment";
import PaymentFilter from "./pages/payments/PaymentFilter";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* WITHOUT SIDEBAR */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* WITH SIDEBAR */}
        <Route
          path="/*"
          element={
            <Layout>
              <Routes>

                <Route path="/dashboard" element={<Dashboard />} />

                {/* STUDENTS */}
                <Route path="/students" element={<Students />} />
                <Route path="/students/add" element={<AddStudent />} />
                <Route path="/students/filter" element={<StudentFilter />} />

                {/* EMPLOYEES */}
                <Route path="/employees" element={<Employees />} />
                <Route path="/employees/add" element={<AddEmployee />} />
                <Route path="/employees/filter" element={<EmployeeFilter />} />

                {/* COURSES */}
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/add" element={<AddCourses />} />
                <Route path="/courses/filter" element={<CourseFilter />} />

                {/* PAYMENTS */}
                <Route path="/payments" element={<Payments />} />
                <Route path="/payments/add" element={<AddPayment />} />
                <Route path="/payments/filter" element={<PaymentFilter />} />

              </Routes>
            </Layout>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;