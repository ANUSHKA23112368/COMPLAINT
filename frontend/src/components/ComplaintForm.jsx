import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";

const initialFormState = {
  name: "",
  email: "",
  title: "",
  description: "",
  category: "Water Supply",
  location: "",
  status: "Pending"
};

const ComplaintForm = ({ onComplaintCreated }) => {
  const [formData, setFormData] = useState(initialFormState);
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
      const response = await axios.post(
        `${API_BASE_URL}/api/complaints`,
        formData
      );

      setMessage(response.data.message);
      onComplaintCreated(response.data.complaint);
      setFormData(initialFormState);
    } catch (error) {
      setMessage(
        error.response?.data?.message
        || (error.code === "ERR_NETWORK"
          ? "Cannot connect to the backend. Start the complaint backend on port 5000 and try again."
          : "Unable to submit complaint")
      );
    }
  };

  return (
    <div className="card">
      <h2>Complaint Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input
            name="name"
            onChange={handleChange}
            placeholder="Rahul Kumar"
            required
            type="text"
            value={formData.name}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            onChange={handleChange}
            placeholder="rahul@gmail.com"
            required
            type="email"
            value={formData.email}
          />
        </div>

        <div className="form-group">
          <label>Complaint Title</label>
          <input
            name="title"
            onChange={handleChange}
            placeholder="Water Leakage Issue"
            required
            type="text"
            value={formData.title}
          />
        </div>

        <div className="form-group">
          <label>Complaint Description</label>
          <textarea
            name="description"
            onChange={handleChange}
            placeholder="Water pipeline damaged near market area."
            required
            rows="4"
            value={formData.description}
          />
        </div>

        <div className="two-column-grid">
          <div className="form-group">
            <label>Complaint Category</label>
            <select
              name="category"
              onChange={handleChange}
              value={formData.category}
            >
              <option>Water Supply</option>
              <option>Electricity</option>
              <option>Garbage</option>
              <option>Road Damage</option>
              <option>Drainage</option>
              <option>Public Safety</option>
            </select>
          </div>

          <div className="form-group">
            <label>Complaint Status</label>
            <select
              name="status"
              onChange={handleChange}
              value={formData.status}
            >
              <option>Pending</option>
              <option>In Review</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Location</label>
          <input
            name="location"
            onChange={handleChange}
            placeholder="Ghaziabad"
            required
            type="text"
            value={formData.location}
          />
        </div>

        {message && (
          <p className="message-box">
            {message}
          </p>
        )}

        <button className="primary-btn" type="submit">
          Submit Complaint
        </button>
      </form>
    </div>
  );
};

export default ComplaintForm;
