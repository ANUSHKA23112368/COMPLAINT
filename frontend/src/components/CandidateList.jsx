import React, { useEffect, useState } from "react";
import axios from "axios";

const CandidateList = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const api = process.env.REACT_APP_API_URL;

      const response = await axios.get(
        `${api}/api/candidates`
      );

      setCandidates(response.data);
      setLoading(false);

    } catch (error) {
      console.log(error);
      setError("Failed to load candidates");
      setLoading(false);
    }
  };

  if (loading) return <p>Loading candidates...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="card">
      <h2>All Candidates</h2>

      <div className="candidate-grid">
        {candidates.map((candidate, index) => (
          <div className="candidate-card" key={index}>
            <h3>{candidate.name}</h3>
            <p>{candidate.email}</p>
            <p>Experience: {candidate.experience} years</p>

            <div className="skills">
              {candidate.skills?.map((skill, i) => (
                <span className="skill-badge" key={i}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CandidateList;