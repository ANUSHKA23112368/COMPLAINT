import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";

const AuthPanel = ({ currentUser, onAuthSuccess, onLogout }) => {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setMessage("");

      const endpoint = mode === "signup"
        ? "/api/auth/signup"
        : "/api/auth/login";

      const payload = mode === "signup"
        ? formData
        : {
            email: formData.email,
            password: formData.password
          };

      const response = await axios.post(
        `${API_BASE_URL}${endpoint}`,
        payload
      );

      onAuthSuccess(response.data);
      setMessage(response.data.message);
      setFormData({
        name: "",
        email: "",
        password: ""
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message
        || (error.code === "ERR_NETWORK"
          ? "Cannot connect to the backend. Make sure the complaint backend is running on port 5000."
          : "Authentication failed")
      );
    }
  };

  if (currentUser) {
    return (
      <div className="card">
        <h2>Secure Authentication</h2>

        <div className="auth-summary">
          <p><strong>Name:</strong> {currentUser.name}</p>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Role:</strong> {currentUser.role}</p>
          <p className="message-box success-box">
            Protected complaint tracking is enabled.
          </p>
        </div>

        <button
          className="secondary-btn"
          onClick={onLogout}
          type="button"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-head">
        <h2>Secure Authentication</h2>

        <div className="toggle-row">
          <button
            className={mode === "login" ? "chip active-chip" : "chip"}
            onClick={() => setMode("login")}
            type="button"
          >
            Login
          </button>

          <button
            className={mode === "signup" ? "chip active-chip" : "chip"}
            onClick={() => setMode("signup")}
            type="button"
          >
            Signup
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === "signup" && (
          <div className="form-group">
            <label>Name</label>
            <input
              name="name"
              onChange={handleChange}
              placeholder="Enter your name"
              required
              type="text"
              value={formData.name}
            />
          </div>
        )}

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            onChange={handleChange}
            placeholder="Enter your email"
            required
            type="email"
            value={formData.email}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            minLength="6"
            name="password"
            onChange={handleChange}
            placeholder="Enter your password"
            required
            type="password"
            value={formData.password}
          />
        </div>

        {message && (
          <p className="message-box">
            {message}
          </p>
        )}

        <button className="primary-btn" type="submit">
          {mode === "signup" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default AuthPanel;
