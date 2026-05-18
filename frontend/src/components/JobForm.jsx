import React, { useState } from "react";
import axios from "axios";

const JobForm = () => {

  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [results, setResults] = useState([]);

  const handleMatch = async () => {

    try {

      const response = await axios.post(
        "https://candidate-backend-ej76.onrender.com/api/match",
        {
          requiredSkills: skills.split(","),
          minExperience: experience
        }
      );

      setResults(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="card">

      <h2>Shortlist Candidates</h2>

      <div className="form-group">

        <label>Required Skills</label>

        <input
          type="text"
          placeholder="React, Node.js"
          onChange={(e) => setSkills(e.target.value)}
        />

      </div>

      <div className="form-group">

        <label>Minimum Experience</label>

        <input
          type="number"
          placeholder="Minimum Experience"
          onChange={(e) => setExperience(e.target.value)}
        />

      </div>

      <button
        className="primary-btn"
        onClick={handleMatch}
      >
        Find Best Candidates
      </button>

      <div style={{ marginTop: "30px" }}>

        {results.map((candidate, index) => (

          <div
            key={index}
            className="candidate-card"
          >

            <h3>{candidate.name}</h3>

            <p>
              Experience: {candidate.experience} years
            </p>

            <div className="skills">

              {candidate.skills.map((skill, i) => (

                <span
                  key={i}
                  className="skill-badge"
                >
                  {skill}
                </span>

              ))}

            </div>

            <div
              className={`score-box ${candidate.ranking.toLowerCase()}`}
            >
              Match Score:
              {" "}
              {candidate.matchScore.toFixed(0)}%
            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default JobForm;