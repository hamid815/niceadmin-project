import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registr.css";
import Logo from "../assests/logo.png";
import { Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    password: "",
    agree: false,
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      form.username === savedUser.username &&
      form.password === savedUser.password
    ) {
      navigate("/app/dashboard");
    } else {
      setError("Login yoki parol noto‘g‘ri");
    }
  };

  return (
    <div className="register-container">
      <h2>
        <img src={Logo} alt="Logo" />
        NiceAdmin
      </h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <h3>Login to Your Account</h3>
        <h4>Enter your username & password to login</h4>

        <label>Username</label>
        <div className="username-position">
          <input 
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            className="pl"
          />
          <div className="div-position">@</div>
        </div>

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="agree"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
            required
          />
          <label htmlFor="agree">Remember me</label>
        </div>

        <button type="submit">Login</button>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <p>
          Don't have account? <Link to="/">Create account</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
