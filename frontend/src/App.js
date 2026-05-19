import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import AuthPanel from "./components/AuthPanel";
import ComplaintForm from "./components/ComplaintForm";
import ComplaintList from "./components/ComplaintList";
import StatusUpdatePanel from "./components/StatusUpdatePanel";
import AIResultPanel from "./components/AIResultPanel";
import { API_BASE_URL } from "./config";
import "./App.css";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("complaintToken") || ""
  );
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem("complaintUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [latestAnalysis, setLatestAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    location: "",
    status: ""
  });

  const categories = useMemo(() => (
    Array.from(new Set(complaints.map((item) => item.category))).filter(Boolean)
  ), [complaints]);

  const fetchComplaints = useCallback(async () => {
    if (!token) {
      setComplaints([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (filters.category) params.append("category", filters.category);
      if (filters.location) params.append("location", filters.location);
      if (filters.status) params.append("status", filters.status);

      const query = params.toString();
      const url = query
        ? `${API_BASE_URL}/api/complaints?${query}`
        : `${API_BASE_URL}/api/complaints`;

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setComplaints(response.data);

      setSelectedComplaint((currentComplaint) => {
        if (!currentComplaint) {
          return currentComplaint;
        }

        const updatedSelectedComplaint = response.data.find(
          (item) => item._id === currentComplaint._id
        );

        return updatedSelectedComplaint || null;
      });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message
        || "Unable to fetch complaints"
      );
    } finally {
      setLoading(false);
    }
  }, [filters.category, filters.location, filters.status, token]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  const handleAuthSuccess = (payload) => {
    setToken(payload.token);
    setCurrentUser(payload.user);
    localStorage.setItem("complaintToken", payload.token);
    localStorage.setItem("complaintUser", JSON.stringify(payload.user));
  };

  const handleLogout = () => {
    setToken("");
    setCurrentUser(null);
    setComplaints([]);
    setSelectedComplaint(null);
    localStorage.removeItem("complaintToken");
    localStorage.removeItem("complaintUser");
  };

  const handleComplaintCreated = (complaint) => {
    setLatestAnalysis(complaint);
    setSelectedComplaint(complaint);

    if (token) {
      fetchComplaints();
    }
  };

  const handleStatusUpdate = async (complaintId, status) => {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/api/complaints/${complaintId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const updatedComplaint = response.data.complaint;

      setComplaints((previousComplaints) => previousComplaints.map((item) => (
        item._id === updatedComplaint._id ? updatedComplaint : item
      )));
      setSelectedComplaint(updatedComplaint);
      setLatestAnalysis(updatedComplaint);
    } catch (requestError) {
      alert(
        requestError.response?.data?.message
        || "Unable to update complaint status"
      );
    }
  };

  const handleAnalyzeComplaint = async (complaintId) => {
    try {
      setAnalyzing(true);

      const response = await axios.post(
        `${API_BASE_URL}/api/ai/analyze`,
        { complaintId }
      );

      const analyzedComplaint = response.data.complaint || {
        ...selectedComplaint,
        ...response.data.analysis
      };

      setLatestAnalysis(analyzedComplaint);
      setSelectedComplaint(analyzedComplaint);
      setComplaints((previousComplaints) => previousComplaints.map((item) => (
        item._id === analyzedComplaint._id ? analyzedComplaint : item
      )));
    } catch (requestError) {
      alert(
        requestError.response?.data?.message
        || "Unable to analyze complaint"
      );
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDeleteComplaint = async (complaintId) => {
    try {
      await axios.delete(
        `${API_BASE_URL}/api/complaints/${complaintId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setComplaints((previousComplaints) => previousComplaints.filter(
        (item) => item._id !== complaintId
      ));

      if (selectedComplaint?._id === complaintId) {
        setSelectedComplaint(null);
      }
    } catch (requestError) {
      alert(
        requestError.response?.data?.message
        || "Unable to delete complaint"
      );
    }
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <h1 className="main-title">
          AI-Based Smart Complaint Management System
        </h1>

        <p className="subtitle">
          MERN Stack complaint registration, tracking, AI categorization,
          JWT authentication and Render-ready deployment flow.
        </p>

        <div className="stats-strip">
          <div className="stat-box">
            <span>Total Complaints</span>
            <strong>{complaints.length}</strong>
          </div>

          <div className="stat-box">
            <span>High Priority</span>
            <strong>
              {complaints.filter((item) => item.priority === "High").length}
            </strong>
          </div>

          <div className="stat-box">
            <span>Resolved</span>
            <strong>
              {complaints.filter((item) => item.status === "Resolved").length}
            </strong>
          </div>

          <div className="stat-box">
            <span>Departments</span>
            <strong>
              {new Set(complaints.map((item) => item.department)).size}
            </strong>
          </div>
        </div>

        <div className="grid-layout">
          <AuthPanel
            currentUser={currentUser}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
          />

          <ComplaintForm onComplaintCreated={handleComplaintCreated} />

          <StatusUpdatePanel
            complaint={selectedComplaint}
            canManage={Boolean(token)}
            onStatusUpdate={handleStatusUpdate}
          />

          <AIResultPanel
            analyzing={analyzing}
            complaint={selectedComplaint || latestAnalysis}
            onAnalyzeComplaint={handleAnalyzeComplaint}
          />
        </div>

        <ComplaintList
          categories={categories}
          complaints={complaints}
          error={error}
          filters={filters}
          loading={loading}
          onDelete={handleDeleteComplaint}
          onFiltersChange={setFilters}
          onSelect={setSelectedComplaint}
          selectedComplaintId={selectedComplaint?._id}
          token={token}
        />
      </div>
    </div>
  );
}

export default App;
