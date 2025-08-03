import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registr.css";
import Logo from "../assests/logo.png";
import { Link } from "react-router-dom";

const Registir = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Ma’lumotlarni localStorage ga yozish
    localStorage.setItem("user", JSON.stringify({
      username: form.username,
      password: form.password
    }));

    console.log("Registered:", form);
    navigate("/login"); // Login sahifasiga o‘tish
  };

  return (
    <div className="register-container">
      <h2>
        <img src={Logo} alt="Logo" />
        NiceAdmin
      </h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <h3>Create an Account</h3>
        <h4>Enter your personal details to create account</h4>

        <label>Your Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />

        <label>Your Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} required />

        <label>Username</label>
        <div className="username-position">
          <input type="text" name="username" value={form.username} onChange={handleChange} required />
          <div className="div-position">@</div>
        </div>

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        <div className="checkbox-group">
          <input type="checkbox" id="agree" name="agree" checked={form.agree} onChange={handleChange} required />
          <label htmlFor="agree">
            I agree and accept the <a href="#">terms and conditions</a>
          </label>
        </div>

        <button type="submit">Create Account</button>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
};

export default Registir;
