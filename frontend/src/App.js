import React from "react";
import CandidateForm from "./components/CandidateForm";
import JobForm from "./components/JobForm";
import CandidateList from "./components/CandidateList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="overlay"></div>

      <div className="main-content">
        <h1 className="main-title">
          AI Candidate Shortlisting System
        </h1>

        <p className="subtitle">
          Smart Recruitment using MERN + OpenRouter AI
        </p>

        <div className="grid-layout">
          <CandidateForm />
          <JobForm />
        </div>

        <CandidateList />
      </div>
    </div>
  );
}

export default App;