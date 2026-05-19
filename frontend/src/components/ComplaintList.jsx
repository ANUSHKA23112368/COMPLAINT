import React from "react";

const ComplaintList = ({
  categories,
  complaints,
  error,
  filters,
  loading,
  onDelete,
  onFiltersChange,
  onSelect,
  selectedComplaintId,
  token
}) => {
  const handleFilterChange = (event) => {
    onFiltersChange({
      ...filters,
      [event.target.name]: event.target.value
    });
  };

  return (
    <div className="card wide-card">
      <div className="card-head">
        <div>
          <h2>Complaint List Page</h2>
          <p className="mini-text">
            Track complaints, filter by category and search by location.
          </p>
        </div>

        {!token && (
          <span className="lock-badge">
            Login required to fetch complaints
          </span>
        )}
      </div>

      <div className="list-toolbar">
        <div className="form-group">
          <label>Filter by Category</label>
          <select
            name="category"
            onChange={handleFilterChange}
            value={filters.category}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Search by Location</label>
          <input
            name="location"
            onChange={handleFilterChange}
            placeholder="Search location"
            type="text"
            value={filters.location}
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            name="status"
            onChange={handleFilterChange}
            value={filters.status}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Review">In Review</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {loading && <p>Loading complaints...</p>}
      {error && <p className="message-box">{error}</p>}

      <div className="complaint-grid">
        {!loading && complaints.length === 0 && (
          <div className="empty-state">
            <h3>No complaints to display</h3>
            <p>
              Submit a complaint first, then login to track and manage it.
            </p>
          </div>
        )}

        {complaints.map((complaint) => (
          <div
            className={
              complaint._id === selectedComplaintId
                ? "complaint-card selected-card"
                : "complaint-card"
            }
            key={complaint._id}
          >
            <div className="card-top-row">
              <h3>{complaint.title}</h3>
              <span className={`status-pill ${complaint.status.toLowerCase().replace(/\s+/g, "-")}`}>
                {complaint.status}
              </span>
            </div>

            <p className="mini-text">{complaint.name} • {complaint.email}</p>
            <p>{complaint.description}</p>

            <div className="details-grid">
              <span><strong>Category:</strong> {complaint.category}</span>
              <span><strong>Location:</strong> {complaint.location}</span>
              <span><strong>Priority:</strong> {complaint.priority}</span>
              <span><strong>Department:</strong> {complaint.department}</span>
            </div>

            <div className="action-row">
              <button
                className="secondary-btn"
                onClick={() => onSelect(complaint)}
                type="button"
              >
                View AI Result
              </button>

              {token && (
                <button
                  className="danger-btn"
                  onClick={() => onDelete(complaint._id)}
                  type="button"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComplaintList;
