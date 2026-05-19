import React, { useEffect, useState } from "react";

const StatusUpdatePanel = ({
  complaint,
  canManage,
  onStatusUpdate
}) => {
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (complaint?.status) {
      setStatus(complaint.status);
    }
  }, [complaint]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!complaint) {
      return;
    }

    onStatusUpdate(complaint._id, status);
  };

  return (
    <div className="card">
      <h2>Complaint Status Update Page</h2>

      {!canManage && (
        <p className="message-box">
          Login to access protected routes and update complaint status.
        </p>
      )}

      {canManage && !complaint && (
        <p className="message-box">
          Select a complaint from the list to update its status.
        </p>
      )}

      {canManage && complaint && (
        <form onSubmit={handleSubmit}>
          <div className="summary-panel">
            <h3>{complaint.title}</h3>
            <p>{complaint.location}</p>
            <p className="mini-text">
              Current Department: {complaint.department}
            </p>
          </div>

          <div className="form-group">
            <label>Update Status</label>
            <select
              onChange={(event) => setStatus(event.target.value)}
              value={status}
            >
              <option>Pending</option>
              <option>In Review</option>
              <option>Resolved</option>
              <option>Rejected</option>
              <option>Closed</option>
            </select>
          </div>

          <button className="primary-btn" type="submit">
            Save Status
          </button>
        </form>
      )}
    </div>
  );
};

export default StatusUpdatePanel;
