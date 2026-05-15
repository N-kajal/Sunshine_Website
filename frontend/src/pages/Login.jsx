import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/login.css";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      form.email === "edustaff@gmail.com" &&
      form.password === "edustaff@123"
    ) {

      navigate("/dashboard");

    } else {

      alert("Invalid credentials");

    }
  };

  return (

    <div className="login-page">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar">

        <div className="logo">Sunshine</div>
        <button
          className="login-btn"
          onClick={() => navigate("/Home")}
        >
          Back
        </button>

      </nav>

      <div className="login-box">

        <form onSubmit={handleLogin}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="hint">
          Demo Login : edustaff@gmail.com / edustaff@123
        </p>

      </div>

    </div>

  );
}

export default Login;