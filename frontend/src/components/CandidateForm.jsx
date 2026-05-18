import React, { useState } from "react";
import axios from "axios";

const CandidateForm = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
    bio: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "https://candidate-backend-ej76.onrender.com/api/candidates",
        {
          ...formData,
          skills: formData.skills.split(",")
        }
      );

      alert("Candidate Added Successfully");
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="card">

      <h2>Add Candidate</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter candidate name"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Skills</label>

          <input
            type="text"
            name="skills"
            placeholder="React, Node.js, MongoDB"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Experience</label>

          <input
            type="number"
            name="experience"
            placeholder="Years of Experience"
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Bio</label>

          <textarea
            name="bio"
            placeholder="Write candidate bio"
            onChange={handleChange}
          ></textarea>
        </div>

        <button
          className="primary-btn"
          type="submit"
        >
          Add Candidate
        </button>

      </form>

    </div>
  );
};

export default CandidateForm;