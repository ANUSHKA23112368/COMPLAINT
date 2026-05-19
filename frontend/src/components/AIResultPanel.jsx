import React from "react";

const AIResultPanel = ({
  analyzing,
  complaint,
  onAnalyzeComplaint
}) => {
  return (
    <div className="card">
      <div className="card-head">
        <h2>AI Analysis Result Display</h2>

        {complaint?._id && (
          <button
            className="secondary-btn"
            onClick={() => onAnalyzeComplaint(complaint._id)}
            type="button"
          >
            {analyzing ? "Analyzing..." : "Run AI Analysis"}
          </button>
        )}
      </div>

      {!complaint && (
        <p className="message-box">
          Submit or select a complaint to view AI-generated priority,
          department, summary and auto-response.
        </p>
      )}

      {complaint && (
        <div className="analysis-stack">
          <div className="analysis-row">
            <span>Priority</span>
            <strong>{complaint.priority}</strong>
          </div>

          <div className="analysis-row">
            <span>Department</span>
            <strong>{complaint.department}</strong>
          </div>

          <div className="analysis-block">
            <span>Complaint Summary</span>
            <p>{complaint.summary}</p>
          </div>

          <div className="analysis-block">
            <span>Auto-generated User Response</span>
            <p>{complaint.autoResponse}</p>
          </div>

          <div className="analysis-row">
            <span>Analysis Source</span>
            <strong>{complaint.analysisSource}</strong>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIResultPanel;
